const User = require('../models/user.model');

function findAll(req, res) {
    const data = User.filterUser(req.query);
    res.status(200).json(data);
}

function findById(req, res) {
    const user = User.findById(req.params.id);
    return user ? res.status(200).json(user) : res.status(404).json({ message: "Usuario no encontrado" });
}

function addUser(req, res) {
    const newUser = User.addUser(req.body);
    res.status(201).json(newUser);
}
function updateUser(req, res) {
    const updateUser = User.updateUser(req.params.id, req.body);
    return updateUser ? res.status(200).json(updateUser) : res.status(404).json({ message: "Usuario no encontrado" });
}


module.exports = {
    findAll,
    findById,
    addUser,
    updateUser
};