import React from 'react'
import '../style.css'

const Card = () => {
  return (
    <div>
        <div className="product-1">
        <img className="img-0" src="https://img.magnific.com/premium-vector/white-dotted-texture-bright-vector-abstract-background-light-dot-pattern_547648-2177.jpg?semt=ais_hybrid&w=740&q=80" alt="Product Image" />
    </div>
        <div className="product">
            <img className="img-1" src="https://i.pinimg.com/736x/e3/f4/65/e3f465584d854d9e49d86b5f5f34d3f5.jpg" alt="Product Image" />
        </div>
        <div className='product-name'>
            <h1>SERUM PORDUCT CARD</h1>
            <h4>Glow Bloom serum is a hydrating, brightening skincare formula designed to nourish the skin barrier, even out tone, and boost natural radiance</h4>
            <h3>Code:#98493</h3>
        </div><div className='Options'>
        <div className="option">
            <button>  </button></div>
        <div className="option-1">
            <button>  </button></div>
        <div className="option-2">
            <button>  </button></div>
        </div>
    </div>
  )
}

export default Card