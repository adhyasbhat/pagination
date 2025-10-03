export default Pagination({productperPage,currentPage})
{
     return(  <div className='pagination-container'>
      <button disabled={currentPage===0} className='pagination-numbers'onClick={()=>handleChange(currentPage-1)}>&larr;</button>
        {[...Array(productperPage).keys()].map((n)=>{
         return <button className={'pagination-numbers '+(n===currentPage ? 'active':"")}onClick={()=>handleChange(n)}>{n}</button>
        })}
        <button disabled={currentPage===productperPage-1} className='pagination-numbers' onClick={()=>handleChange(currentPage+1)}>&rarr;</button>
      </div>
    )
}