// Renderiza a imagem do post em WebP com fallback (jpg/png) para browsers antigos.
// `post.img` aponta para o arquivo raster de fallback; o WebP é derivado da extensão.
export default function PostImage({ post, ...imgProps }) {
  const webp = post.img.replace(/\.(png|jpe?g)$/i, '.webp')
  return (
    <picture>
      <source srcSet={webp} type="image/webp" />
      <img src={post.img} alt={post.imgAlt} {...imgProps} />
    </picture>
  )
}
