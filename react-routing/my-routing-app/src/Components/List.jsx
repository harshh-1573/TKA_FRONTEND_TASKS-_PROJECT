import React from 'react'

const List = () => {

    const fruits = ['Apple', 'Banana', 'Cherry'];
  return (
    <div>List


        {
            <ol  type='a'>
                {
                    fruits.map((item,index)=>(
                        <li key={index}>{item}</li>
                    ))
                }
            </ol>
        }
    </div>
  )
}

export default List