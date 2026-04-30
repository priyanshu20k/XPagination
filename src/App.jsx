import { useEffect, useState } from "react";
import "./App.css";
import Post from "./Components/Post";
import Pagination from "./Components/Pagination";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(10);

  useEffect(() => {
    // React 19 best practice: keep async logic stable
    const fetchData = async () => {
      setLoading(true);
      try {
        const API_URL =
          "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json";

        const response = await fetch(API_URL);
        
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const res = await response.json();
        setUserData(res);
      } catch (err) {
        alert("failed to fetch data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Pagination Logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = userData.slice(indexOfFirstUser, indexOfLastUser);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="main">
      <h1>Employee Data Table</h1>
      {/* Ensure Post component handles the 'posts' prop name correctly */}
      <Post loading={loading} posts={currentUsers} />
      <Pagination
        usersPerPage={usersPerPage}
        totalUsers={userData.length}
        paginate={paginate}
        currentPage={currentPage}
      />
    </div>
  );
};

export default App;