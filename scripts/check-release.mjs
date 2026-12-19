import {readFileSync, readdirSync, statSync} from "node:fs"
import assert from "node:assert/strict"
const read = path => readFileSync(path, "utf8")
const homepage = read("dist/index.html")
assert.match(homepage, /film/i)
assert.match(homepage, /进入影集/)
assert.match(read("dist/film/index.html"), /进入影集/)
const data = JSON.parse(read("src/data/albums.generated.json"))
const albums = Array.isArray(data) ? data : data.albums
assert.ok(albums.length)
for (const {slug} of albums) {
  assert.ok(slug)
  const detail = JSON.parse(read("dist/album-data/" + slug + ".json"))
  assert.ok(statSync("dist/gallery/" + slug + "/index.html").size)
  const paths = JSON.stringify(detail).match(/\/albums\/[^"?#]+?\.(?:avif|webp)/g) || []
  assert.ok(paths.length, slug)
  for (const path of new Set(paths)) assert.ok(statSync("dist" + decodeURIComponent(path)).size)
}
console.log("Verified albums", albums.length)
