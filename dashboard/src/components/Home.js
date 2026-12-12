import React, { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const { data } = await axios.post(
          "https://zerodha-clone-7e2t.onrender.com/",
          {},
          {
            withCredentials: true,
          },
        );

        if (data.status) {
          setIsVerified(true);
        } else {
          window.location.href =
            "https://zerodha-clone-1-frontend-565p.onrender.com/login";
        }
      } catch (error) {
        console.error("Verification failed:", error);

        window.location.href =
          "https://zerodha-clone-1-frontend-565p.onrender.com/login";
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, []);

  if (loading) {
    return <h2>Verifying user...</h2>;
  }

  if (!isVerified) {
    return null;
  }

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
