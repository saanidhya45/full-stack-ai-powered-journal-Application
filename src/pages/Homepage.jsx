import React, { useEffect } from 'react'
import Content1 from './Content1'
import Content2 from './Content2'
import axios from 'axios'
import { useUserContext } from '../context/userContextProvider'
import { useNavigate } from 'react-router-dom'

const Homepage = () => {
  const Token = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  const { setNotes } = useUserContext();

  const fetchNotes = async () => {
    try {
      const notes = await axios.get("http://localhost:8000/api/notes", {
        headers: {
          Authorization: `Bearer ${Token}`
        }
      })
      if (notes) {
        setNotes(notes.data)
      }
    } catch (error) {
      console.log(error.response)
      if (error.response?.status === 401) {
        navigate('/login')
      }
    }
  }

  useEffect(() => {
    if (!Token) {
      navigate('/login')
      return
    }
    fetchNotes();
  }, [])

  return (
    <div className='h-screen flex overflow-hidden'>
      <Content1 />
      <div className='flex-1 overflow-y-auto'>
        <Content2 />
      </div>
    </div>
  )
}

export default Homepage