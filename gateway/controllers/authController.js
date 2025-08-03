const { generateToken } = require('../utils/jwt');

exports.login = (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === 'admin123') {
    const token = generateToken({ username: 'admin', role: 'admin' });
    return res.json({ token });
  }

  return res.status(401).json({ error: 'Invalid credentials' });
};
