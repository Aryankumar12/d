let users = [
  { id: 1, name: "Aryan" },
  { id: 2, name: "Rahul" }
];

const getAllUsers = (req, res)=>{
    res.json(users);
}

const getUserById = (req, res)=>{
    let id = req.params.id;
    let user = null;

    for(let i = 0;i<users.length;i++){
        if(users[i].id == id){
            user = users[i];
            break;
        }
    }
    if(user == null){
        return   res.status(400).send("No user found");
    }

    res.send(user.name);
}

const updateUserById = (req, res)=>{

    let user = null;
    for(let i = 0;i<users.length;i++){
        if(users[i].id == req.params.id){
            user = users[i];
            break;
        }
    }
    if(user == null){
      return   res.status(400).send("No user found");
    }

    user.name = req.body.name;
    res.json(users);
}

const deleteUserById = (req,res)=>{
    const id = Number(req.params.id);
    users = users.filter(user =>user.id !== id);
    res.json(users);
}
const createUser = (req, res) => {
  const user = {
    id: Date.now(),
    name: req.body.name
  };

  users.push(user);
  res.status(201).json(user);
};


module.exports = {
    getAllUsers,
    getUserById,
    updateUserById,
    deleteUserById,
    createUser
}