import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Home = () => {

    const [movieName, setMovieName] = useState('');
    const [movieGenre, setMovieGenre] = useState('');
    const [movies, setMovies] = useState([]);
    const [change, setChange] = useState([]);
    const [showEdit, setShowEdit] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        getData()
    }, [change])

    const onCreate = async () => {
        try {
            if(movieName == "" || movieGenre == ""){
                alert("Enter Name and Genre");
            }else{
                let reqBody = {
                    "name": movieName,
                    "genre": movieGenre
                }
                let apiResponse = await axios.post("https://crudtask2server.onrender.com/movies", reqBody);
                if(apiResponse.status === 201){
                    setChange(apiResponse);
                    setMovieGenre('');
                    setMovieName('');
                    alert("Added Successfully");
                }
            }

        } catch (error) {
            console.log(error);
            alert("Failed to add on Server")
        }
    }


    const getData = async () => {
        try {
            let apiResponse = await axios.get("https://crudtask2server.onrender.com/movies");
            if(apiResponse.status === 200){
                setMovies(apiResponse.data);
            }
        } catch (error) {
            console.log(error);
        }
    }

    const onDelete = async (id) => {
        try {
            let apiResponse = await axios.delete(`https://crudtask2server.onrender.com/movies/${id}`);
            if(apiResponse.status === 200){
                setChange(apiResponse);
            }
        } catch (error) {
            console.log(error);
            alert("Failed to Delete");
        }
    }


    const onUpdate  = async () => {
        try {

            let reqBody = {
                "name": movieName,
                "genre": movieGenre
            }
            let apiResponse = await axios.put(`https://crudtask2server.onrender.com/movies/${editId}`, reqBody);
            if(apiResponse.status === 200){
                setEditId(null);
                setMovieGenre('');
                setMovieName('');
                setShowEdit(false);
                setChange(apiResponse);
            }
        } catch (error) {
            console.log(error);
            alert("Failed to Edit");
        }
    }


  return (
    <section>
        <h1 className='display-1 p-3 text-primary fw-bolded text-center'>Movies Management System</h1>
        <div className='d-flex justify-content-center gap-5 p-5'>
            <input  placeholder='Movie Name' value={movieName} className='form-control w-50' type="text" onChange={(e) => setMovieName(e.target.value)} />
            <input  placeholder='Genre' value={movieGenre} className='form-control w-50' type="text" onChange={(e) => setMovieGenre(e.target.value)} />

            {
                showEdit ? <button className='btn btn-warning' onClick={onUpdate}>Edit</button> : <button className='btn btn-success' onClick={onCreate} >Add</button>
            } 
            
        </div>
        <div className='p-5'>
            <table className='table table-warning table-stripped table-hover table-bordered text-center'>
                <thead>
                    <tr>
                        <th>SI NO</th>
                        <th>Movies</th>
                        <th>Genre</th>
                        <th>Options</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        movies.length > 0 ? <>
                            {
                                movies.map((eachMovie) => (
                                    <tr>
                                        <td>{eachMovie.id}</td>
                                        <td>{eachMovie.name}</td>
                                        <td>{eachMovie.genre}</td>
                                        <td className='d-flex justify-content-center gap-3'>
                                            <button className='btn btn-warning' onClick={() => {
                                                setMovieName(eachMovie.name);
                                                setMovieGenre(eachMovie.genre);
                                                setShowEdit(true);
                                                setEditId(eachMovie.id)
                                            }}>Edit</button>
                                            <button className='btn btn-danger' onClick={() => onDelete(eachMovie.id)}>Delete</button>
                                        </td>
                                    </tr>
                                ))
                            }
                        </> : <tr>
                        <td>-</td>
                        <td>Add Movies</td>
                        <td>--</td>
                        <td>--</td>
                    </tr>
                    }
                </tbody>
                </table>
        </div>
    </section>
  )
}

export default Home