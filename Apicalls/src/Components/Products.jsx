import {useSelector,useDispatch} from 'react-redux';
import FetchProducts from '../ApiCalls/Products';
import { useEffect } from 'react';

const Products = () => {
    const selector = useSelector((state) => state.products);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(FetchProducts());
    }
    , [dispatch])
    const { loading, products, error } = selector;
  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <ul>
          {products.map((product) => (
             <article key={product.id}>
                <p>Product Name: {product.title}</p>
                <p>Product Price: {product.price}</p>
                <img src={product.image} alt={product.title} />
                <button>Add To Cart</button>
              </article>
            
          ))}
        </ul>
      )}
    </div>
  )
}

export default Products