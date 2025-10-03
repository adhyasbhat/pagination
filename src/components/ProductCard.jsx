export default  ProductCard = ({ image, title }) => {
  return (
    <>
      <div className='card'>
        <img src={image} alt={title} className='image' />
        <span className='title'>{title}</span>
      </div>
    </>
  )
}