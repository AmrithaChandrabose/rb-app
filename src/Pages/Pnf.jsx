import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div>
      <div className="d-flex justify-content-center align-items-center ">

        <img className="w-75" src="https://www.shutterstock.com/image-vector/electric-socket-plug-connect-get-260nw-1961387587.jpg" alt="pnf" />
        <div>
          <p>Oh No!</p>
          <h3 className="text-warning">Look Like You're Lost </h3>
          <p> The page you are looking for is not available</p>
          <Link to={"/"} className="bg-black px-3 py-2 text-light my-5 d-inline-block text-decoration-none"> Home</Link>
        </div>
      </div>
    </div>
  )
}

export default Pnf