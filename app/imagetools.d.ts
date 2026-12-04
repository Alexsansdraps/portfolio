/**
 * Images importées avec ?capture, ?telephone ou ?portrait (vite-imagetools, voir `variantes` dans nuxt.config.ts) :
 * la plus grande taille (src, w, h) et toutes les tailles fabriquées au build (srcset).
 */
interface ImageVariantes { src: string, w: number, h: number, srcset?: string }

declare module '*?capture' {
  const image: ImageVariantes
  export default image
}
declare module '*?telephone' {
  const image: ImageVariantes
  export default image
}
declare module '*?portrait' {
  const image: ImageVariantes
  export default image
}
