import React, { createContext, useState } from 'react'

export const userDataContext = createContext();

const UserContext = ({ children }) => {
    const [userData, setUserData] = useState("");

    return (
        <>
            <userDataContext.Provider value={{ userData, setUserData }}>

                <div>{children}</div>
            </userDataContext.Provider>
        </>
    )
}

export default UserContext
