import { useState, useEffect } from "react";

const UserForm = ({addUser, editUser, updateUser}) => {
  const [user, setUser] = useState({
    name: "",
    email:"",
    role:"",
    status:"Active",
  });

  useEffect(()=>{
    if (editUser){
      setUser(editUser);
    }
  },[editUser]);

  const handleChange = (e) =>{
    setUser({...user, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) =>{
    e.preventDefault();

    if(!user.name || !user.email || !user.role){
      alert("Please fill all fields");
      return;
    }
    
    if(editUser){
      updateUser(user);
    }
    else{
      addUser({...user, id:Date.now(), createdAt: new Date().toLocaleDateString(),});
    };

    setUser({
      name: "",
      email: "",
      role:"",
      status:"Active",
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="form-container">
        <input type="text" name="name" placeholder="Enter Name" value={user.name} onChange={handleChange} />

        <input type="email" name="email" placeholder="Enter Email" value={user.email} onChange={handleChange} />

        <input type="text" name="role" placeholder="Enter Role" value={user.role} onChange={handleChange} />

        <select name="status" value={user.status} onChange={handleChange}>
          <option>Active</option>
          <option>Inactive</option>
        </select> 

        <button type="submit"> {editUser ? "Update User": "Add User"}</button>
      </form>
    </>
  );
}

export default UserForm;