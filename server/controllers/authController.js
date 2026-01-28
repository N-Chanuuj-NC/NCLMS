const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
<<<<<<< HEAD
=======
const LoginActivity = require('../models/LoginActivity');
>>>>>>> admin_side

function signToken(user) {
  // include both shapes to stay compatible with different middlewares/frontends
  const payload = {
    id: String(user._id),
    role: user.role,
    email: user.email,
    user: { id: String(user._id), role: user.role, email: user.email },
  };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
}

<<<<<<< HEAD
=======
function getRequestMeta(req) {
  const ipRaw = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '';
  const ip = Array.isArray(ipRaw) ? ipRaw[0] : String(ipRaw).split(',')[0].trim();
  const userAgent = req.headers['user-agent'] || '';
  return { ip, userAgent };
}

>>>>>>> admin_side
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed,
      // default to student unless explicitly sent
      role: role || 'student',
    });

    return res.status(201).json({
      message: 'User registered successfully',
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

<<<<<<< HEAD
    // simple admin login shortcut used by the existing UI
    if (email === 'admin@gmail.com' && password === 'admin123') {
      const token = jwt.sign(
        {
          id: 'admin',
          role: 'admin',
          email: 'admin@gmail.com',
          user: { id: 'admin', role: 'admin', email: 'admin@gmail.com' },
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.json({ token, role: 'admin', user: { id: 'admin', name: 'Admin', email: 'admin@gmail.com', role: 'admin' } });
    }

=======
>>>>>>> admin_side
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

<<<<<<< HEAD
=======
    // ✅ Block / Unblock enforcement
    if (user.isBlocked) {
      const { ip, userAgent } = getRequestMeta(req);
      await LoginActivity.create({
        userId: user._id,
        role: user.role,
        action: 'BLOCKED_LOGIN',
        ip,
        userAgent,
        meta: { email: user.email },
      });
      return res.status(403).json({ message: 'You are blocked by Admin' });
    }

>>>>>>> admin_side
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = signToken(user);
<<<<<<< HEAD
=======

    // Track login activity
    const { ip, userAgent } = getRequestMeta(req);
    user.lastLoginAt = new Date();
    user.lastLoginIp = ip;
    user.lastUserAgent = userAgent;
    await user.save();

    // Emit activity (if socket is available)
    const activity = await LoginActivity.create({
      userId: user._id,
      role: user.role,
      action: 'LOGIN',
      ip,
      userAgent,
      meta: { email: user.email, name: user.name },
    });

    if (req.app.get('io')) {
      req.app.get('io').emit('activity:new', {
        _id: activity._id,
        userId: user._id,
        role: user.role,
        action: 'LOGIN',
        ip,
        userAgent,
        createdAt: activity.createdAt,
        meta: activity.meta,
      });
    }

>>>>>>> admin_side
    return res.json({
      token,
      role: user.role,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
<<<<<<< HEAD
=======

// Optional logout endpoint (JWT is stateless, but we log it for Recent Activity)
exports.logout = async (req, res) => {
  try {
    const { ip, userAgent } = getRequestMeta(req);
    const user = req.user;
    if (!user?.id) return res.json({ message: 'Logged out' });

    const activity = await LoginActivity.create({
      userId: user.id,
      role: user.role,
      action: 'LOGOUT',
      ip,
      userAgent,
      meta: { email: user.email },
    });

    if (req.app.get('io')) {
      req.app.get('io').emit('activity:new', {
        _id: activity._id,
        userId: user.id,
        role: user.role,
        action: 'LOGOUT',
        ip,
        userAgent,
        createdAt: activity.createdAt,
        meta: activity.meta,
      });
    }

    return res.json({ message: 'Logged out' });
  } catch (err) {
    console.error('Logout error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
>>>>>>> admin_side
