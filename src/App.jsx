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
    const fetchData = async () => {
      setLoading(true);
      try {
        const API_URL = "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json";
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error();
        const res = await response.json();
        setUserData(res);
      } catch (err) {
        alert("failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  // Safer slicing to prevent errors during initial render
  const currentUsers = (userData || []).slice(indexOfFirstUser, indexOfLastUser);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="main">
      <h1>Employee Data Table</h1>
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