const { randomUUID } = require("node:crypto");

let users = [
    { id: randomUUID(), name: "Israel", email: "iarjona@gmail.com", active: true, age: 43 },
    { id: randomUUID(), name: "Alma", email: "amercado@gmail.com", active: false, age: 22 }
];

function findAll() {
    return users;
}

function findById(id) {
    return users.find((u) => u.id === id) || null;
}

function addUser(item) {
    const user = {
        id: randomUUID(),
        name: item.name,    //obligattorio
        email: item.email,  //obligatorio
        active: true,       // Por defecto, los nuevos usuarios están activos.
        age: item.age       //obligatorio
    };
    users.push(user);
    return user;
}

function updateUser(id, data) {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) {
        return null;
    }
    users[index] = {
        ...users[index],
        name: typeof data.name === "undefined" ? users[index].name : data.name,
        email: typeof data.email === "undefined" ? users[index].email : data.email,
        active: typeof data.active === "undefined" ? users[index].active : Boolean(data.active),
        age: typeof data.age === "undefined" ? users[index].age : Number(data.age)
    }
    return users[index];
}

function filterUser(filter = {}) {
    let result = users;

    if (filter.name) {
        const q = String(filter.name).toLowerCase();
        result = result.filter((item) => item.name.toLowerCase().includes(q));
    }
    if (filter.email) {
        const q = String(filter.email).toLowerCase();
        result = result.filter((item) => item.email.toLowerCase().includes(q));
    }
    if (filter.age) {
        const q = Number(filter.age);
        result = result.filter((item) => item.age === q);
    }
    if (typeof filter.active !== 'undefined') {
        const q = filter.active === 'true';
        result = result.filter(item => item.active === q);
    }

    return result;
}

module.exports = {
    findAll,
    findById,
    addUser,
    updateUser,
    filterUser
};