// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function UserList() {
//   const [listOfUser, setListOfUser] = useState([]);

//   useEffect(() => {
//     axios
//       .get("https://jsonplaceholder.typicode.com/users")
//       .then((response) => {
//         setListOfUser(response.data);
//       })



// // In simple words:
// // If the request fails, this code runs.
//       .catch((error) => {
//   console.error("Error fetching users:", error);
//   alert("Failed to load users. Please try again later.");
// });


//   }, []);

//   return (
//     <div className="users-container">
//       <h2>List of Users</h2>

//       {listOfUser.map((user) => (
//         <div className="user-card" key={user.id}>
//           <h4>{user.name}</h4>
//           <p><strong>Username:</strong> {user.username}</p>
//           <p><strong>Email:</strong> {user.email}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default UserList;
        
        import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })

     // // In simple words:
// // If the request fails, this code runs.
      .catch((error) => {
  console.error("Error fetching users:", error);
  alert("Failed to load users. Please try again later.");
});


  }, []);

  

  return (
    <div className="users-container">
      {listOfUser.map((user) => (
        <div className="user-card" key={user.id}>
          <div className="avatar">
            {user.name.charAt(0)}
          </div>

          <h4>{user.name}</h4>
          <span className="username">@{user.username}</span>
          <p className="email">{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default UserList;




