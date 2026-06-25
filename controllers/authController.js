const supabase = require('../config/supabaseClient');

const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please provide name, email and password' });
    }

    const { data: existingUser } = await supabase
        .from('students')
        .select('*')
        .eq('email', email)
        .single();

    if (existingUser) {
        return res.status(400).json({ message: 'Email already registered' });
    }

    const { data, error } = await supabase
        .from('students')
        .insert([{ name, email, password }])
        .select();

    if (error) {
        return res.status(500).json({ message: 'Registration failed', error });
    }

    res.status(201).json({ message: 'Student registered successfully!', data });
};

const login = async (req, res) => {
    const { email, password } = req.body;

    // Check if all fields are provided
    if (!email || !password) {
        return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Find student by email
    const { data: student, error } = await supabase
        .from('students')
        .select('*')
        .eq('email', email)
        .single();

    if (error || !student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    // Check if password matches
    if (student.password !== password) {
        return res.status(401).json({ message: 'Incorrect password' });
    }

    res.status(200).json({
        message: 'Login successful!',
        data: {
            id: student.id,
            name: student.name,
            email: student.email
        }
    });
};

module.exports = { register, login };