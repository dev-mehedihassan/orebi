import React from 'react'
import Container from '../../components/common/Container';
import { useParams } from 'react-router';

const SingleProductIndex = () => {

    const params = useParams();

  return (
    <div>
        <Container>
            <h3 className="text-2xl font-bold">SingleProductIndex: {params && params.id}</h3>
        </Container>
    </div>
  )
}

export default SingleProductIndex