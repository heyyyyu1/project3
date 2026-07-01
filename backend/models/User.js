import bcrypt from 'bcryptjs';
import { readDB, writeDB } from '../utils/db.js';

class User {
  static async create(userData) {
    const users = readDB('users');
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);

    const user = {
      _id: id,
      name: userData.name,
      email: userData.email.toLowerCase(),
      password: hashedPassword,
      profilePicture: '',
      dreamCompany: userData.dreamCompany || '',
      dreamRole: userData.dreamRole || '',
      experienceLevel: userData.experienceLevel || 'beginner',
      targetTimeframe: userData.targetTimeframe || '6months',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    users.push(user);
    writeDB('users', users);

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static async findOne(query) {
    const users = readDB('users');
    return users.find(user => {
      if (query.email) return user.email === query.email.toLowerCase();
      if (query._id) return user._id === query._id;
      return false;
    });
  }

  static async findById(id) {
    const users = readDB('users');
    return users.find(user => user._id === id);
  }

  static async matchPassword(enteredPassword, hashedPassword) {
    return await bcrypt.compare(enteredPassword, hashedPassword);
  }

  static async update(id, updateData) {
    const users = readDB('users');
    const index = users.findIndex(user => user._id === id);

    if (index === -1) return null;

    if (updateData.password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(updateData.password, salt);
    }

    users[index] = {
      ...users[index],
      ...updateData,
      updatedAt: new Date().toISOString(),
    };

    writeDB('users', users);

    const { password, ...userWithoutPassword } = users[index];
    return userWithoutPassword;
  }
}

export default User;
