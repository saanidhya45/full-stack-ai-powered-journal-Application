import { createContext, useContext, useState } from "react";

const userContext = createContext();

export const useUserContext = () => useContext(userContext);

export const ContextProvider = ({children}) => {

    const [Email, setEmail] = useState('')
    const [Password, setPassword] = useState('');
    const [Username, setUsername] = useState('')
    const [Title, setTitle] = useState('');
    const [Description, setDescription] = useState('')
    const [Mood, setMood] = useState('')
    const [Notes, setNotes] = useState([])

   return (
      <userContext.Provider value={{Email, setEmail,Password, setPassword,Username, setUsername,Title, setTitle,Description, setDescription, Mood, setMood,Notes, setNotes}}>
        {children}
    </userContext.Provider>
   );
};