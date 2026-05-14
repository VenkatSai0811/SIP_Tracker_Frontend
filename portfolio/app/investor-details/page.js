"use client";

import React, { useContext, useEffect } from "react";
import ProfileContext from "../core/contexts/ProfileContext";
import { useRouter } from "next/navigation";

const Page = () => {

  const router = useRouter();

  const { userData } = useContext(ProfileContext);

  useEffect(() => {

    if (!userData) {
      router.push("/login");
    }

  }, [userData]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">

      {userData && (

        <div className="bg-white p-8 rounded-xl shadow-lg w-[400px]">

          <h1 className="text-3xl font-bold text-center mb-6 text-black">
            Investor Details
          </h1>

          <div className="space-y-3 text-black">

            <p>
              <span className="font-semibold">Investor ID:</span>{" "}
              {userData.investor_id}
            </p>

            <p>
              <span className="font-semibold">First Name:</span>{" "}
              {userData.first_name}
            </p>

            <p>
              <span className="font-semibold">Last Name:</span>{" "}
              {userData.last_name}
            </p>

            <p>
              <span className="font-semibold">Email:</span>{" "}
              {userData.email}
            </p>

            <p>
              <span className="font-semibold">Phone:</span>{" "}
              {userData.phone_number}
            </p>

            <p>
              <span className="font-semibold">PAN Number:</span>{" "}
              {userData.pan_number}
            </p>

          </div>

        </div>

      )}

    </div>
  );
};

export default Page;