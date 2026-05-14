"use client";

import ProfileContext from "../contexts/ProfileContext";
import { useState } from "react";

export default function ProfileProvider({ children }) {

  const [userData, setUserData] = useState(null);

  function storeInvestorData(data) {
    setUserData(data);
  }

  return (
    <ProfileContext.Provider
      value={{
        userData,
        storeInvestorData,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}