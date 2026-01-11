const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");

module.exports = {
  // Barcha foydalanuvchilar yoki bitta foydalanuvchi
  async GET_USER(req, res) {
    try {
      const users = await readDb("users");
      const { id } = req.params;

      if (id) {
        const findUser = users.find(user => user.id == id);
        if (!findUser) {
          return res.status(404).json({ message: "User not found", status: 404 });
        }
        return res.json(findUser);
      }

      return res.json(users);
    } catch (err) {
      return res.status(500).json({ message: err.message, status: 500 });
    }
  },

  // Foydalanuvchini o'chirish
  async DELETE_USER(req, res) {
    try {
      const { id } = req.params;
      let users = await readDb("users");
      const findUser = users.find(user => user.id == id);

      if (!findUser) {
        return res.status(404).json({ message: "User not found", status: 404 });
      }

      users = users.filter(user => user.id != id);
      await writeDb("users", users);
      return res.json({ message: "User deleted", status: 200 });
    } catch (err) {
      return res.status(500).json({ message: err.message, status: 500 });
    }
  },

  // Foydalanuvchi yaratish
  async CREATE_USER(req, res) {
    try {
      let newUser = req.body;
      const users = await readDb("users");

      newUser = { id: users.length ? users.at(-1).id + 1 : 1, ...newUser };
      users.push(newUser);

      await writeDb("users", users);
      return res.status(201).json({ message: "User successfully created", status: 201 });
    } catch (err) {
      return res.status(500).json({ message: err.message, status: 500 });
    }
  },

  // Foydalanuvchini yangilash
  async UPDATE_USER(req, res) {
    try {
      const { id } = req.params;
      const users = await readDb("users");
      const idx = users.findIndex(user => user.id == id);

      if (idx === -1) {
        return res.status(404).json({ message: "User not found", status: 404 });
      }

      users[idx] = { ...users[idx], ...req.body };
      await writeDb("users", users);

      return res.json({ message: "User updated", status: 200 });
    } catch (err) {
      return res.status(500).json({ message: err.message, status: 500 });
    }
  }
};
