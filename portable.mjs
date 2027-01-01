import fs from "node:fs";
const read = (p) => fs.readFileSync("dist/" + p, "utf8");
const files = fs.readdirSync("dist/assets");
const types = {
  webp: "image/webp",
  pdf: "application/pdf",
  woff2: "font/woff2",
  svg: "image/svg+xml",
};
const assets = Object.fromEntries(
  fs
    .readdirSync("public")
    .filter((n) => types[n.split(".").pop()])
    .map((n) => [
      n,
      "data:" +
        types[n.split(".").pop()] +
        ";base64," +
        fs.readFileSync("dist/" + n).toString("base64"),
    ]),
);
let css = read("assets/" + files.find((n) => n.endsWith("css"))).replaceAll(
  "../inter.woff2",
  assets["inter.woff2"],
);
let js = read("assets/" + files.find((n) => n.endsWith(".js"))).replaceAll(
  "</script",
  "<\\/script",
);
let page = read("index.html")
  .replace(/<script type="module"[^>]+><\/script>/, "")
  .replace(/<link rel="stylesheet"[^>]+>/, () => "<style>" + css + "</style>")
  .replace("./mark.svg", assets["mark.svg"])
  .replace("./inter.woff2", assets["inter.woff2"])
  .replace(
    "</body>",
    () =>
      "<script>window.portfolioAssets=" +
      JSON.stringify(assets) +
      '</script><script type="module">' +
      js +
      "</script></body>",
  );
fs.writeFileSync("Lalit-Mahajan-Light.html", page);
