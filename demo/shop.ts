import { check } from "marko-plandalf"
export default check("src/shop.ts", {
  host: "YOUR-ORG.plandalf.dev", mode: "test", everywhere: false,
  elements: { buy: { link: "course", label: "Buy now" } }
})
