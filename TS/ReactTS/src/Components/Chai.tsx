

 
  interface ChaiCofee{
    name : string
    price: number
    isspecial?: boolean

 }


 export  function Chai({name, price, isspecial = false}: ChaiCofee) {
  return (
    <article>
        <h2>
          {name} {isspecial && <span>*</span>}

        </h2>
        <p>{price}</p>
        <p>{isspecial}</p>
    </article>
  )
}


