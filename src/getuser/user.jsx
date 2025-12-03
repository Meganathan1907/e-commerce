import React, { useEffect, useState } from "react";
import "./user.css";
import axios from "axios";
import { Link } from "react-router-dom";


const User = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Fetching users...");
        const response = await axios.get("http://localhost:5000/api/users");
        console.log("Response:", response);
        setUsers(response.data);
      } catch (error) {
        console.error("Error while fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

   const deleteUser = async (userId) => {
  await axios
   .delete(`http://localhost:5000/api/delete/user/${userId}`)
   .then((response) => {
    setUsers((prevUser) => prevUser.filter((user) => user._id !== userId)); // prevUser represents the current list of users before the deletion.,
    // This removes the deleted user from the list.
    // It keeps only users whose _id is not equal to userId.
  
   })
   .catch((error) => {
    console.log(error);
   });
 };


  return (
    <div className="userTable">
   
    <Link to="/add" type="submit" className="btn btn-primary">Add user</Link>


      <table border="1" className="table table-bordered">
        <thead>
          <tr>
            <th>sl no</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={user._id || index}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
                <td>
               
                <Link to={"/update/" + user._id}  type="button" class="btn btn-info"> 
               <i class="fa-solid fa-pen-to-square"></i>
               </Link>
          |

            <button
          onClick={() => deleteUser(user._id)}
          type="button"
          class="btn btn-danger"
         >
          <i class="fa-solid fa-trash"></i>
         </button>

                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default User;
