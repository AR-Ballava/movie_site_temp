import React, { useState } from 'react'
import {movies} from './data.js'

const Movies = () => {
  const [movieList, setmovieList] = useState(movies);

  const filterByCategory = (cat) =>{
    setmovieList(movies.filter((data)=> data.category == cat));
  }
  return (
    <>
      <div className="my-3 text-center ">
        <button onClick={()=> setmovieList(movies)} type="button" className="btn btn-outline-primary mx-4">All</button>
        <button onClick={()=> filterByCategory("Action")} type="button" className="btn btn-outline-secondary mx-4">Action</button>
        <button onClick={()=> filterByCategory("Thriller")} type="button" className="btn btn-outline-success mx-4">Thriller</button>
        <button onClick={()=> filterByCategory("Animation")} type="button" className="btn btn-outline-danger mx-4">Animation</button>
        <button onClick={()=> filterByCategory("Hooror")} type="button" className="btn btn-outline-warning mx-4">Hooror</button>
        <button onClick={()=> filterByCategory("Drama")} type="button" className="btn btn-outline-info mx-4">Drama</button>
        <button onClick={()=> filterByCategory("Sci - Fi")} type="button" className="btn btn-outline-light mx-4">Sci - Fi</button>
      </div>
    <div style={
      {
        display: 'flex',
        justifyContent: 'center', 
        alignItems:'center',
        flexWrap: 'wrap',
        gap: '1rem',
        textAlign: 'center',
        width: '1300px',
        margin: 'auto',
        textAlignLast: 'center',
        marginTop: '1.5rem'
      }
    }>
      {movieList.map((data) => <div key={data.id} style={{maxWidth:'280px'}}>
        <div style={{padding:'10px'}} className="hover_effect">
          <img src={data.poster_path} alt="img" style={{width:'200px', borderRadius:'10px', border:'1.7px solid yellow'}}/>
        </div>
        <h5>{data.title}</h5>
        <p>{data.release_date}</p>

      </div>)}
    </div>
    </>
  )
}

export default Movies