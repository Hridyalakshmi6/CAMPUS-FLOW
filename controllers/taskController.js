const supabase = require('../config/supabaseClient');
const axios = require('axios');
require('dotenv').config();

// GET all tasks
const getTasks = async (req, res) => {
    const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        return res.status(500).json({ message: 'Failed to fetch tasks', error });
    }

    res.status(200).json({ message: 'Tasks fetched successfully!', data });
};

// POST create a task
const createTask = async (req, res) => {
    const { title, description, deadline, student_id } = req.body;

    if (!title || !student_id) {
        return res.status(400).json({ message: 'Please provide title and student_id' });
    }

    const { data, error } = await supabase
        .from('tasks')
        .insert([{ title, description, deadline, student_id, status: 'pending' }])
        .select();

    if (error) {
        return res.status(500).json({ message: 'Failed to create task', error });
    }

    // Send data to n8n webhook
    if (process.env.N8N_DEADLINE_WEBHOOK) {
        try {
            await axios.post(process.env.N8N_DEADLINE_WEBHOOK, {
                task: data[0]
            });
            console.log('Webhook sent to n8n successfully!');
        } catch (webhookError) {
            console.log('Webhook failed but task was created:', webhookError.message);
        }
    }

    res.status(201).json({ message: 'Task created successfully!', data });
};

// PUT update a task
const updateTask = async (req, res) => {
    const { id } = req.params;
    const { title, description, deadline, status } = req.body;

    const { data, error } = await supabase
        .from('tasks')
        .update({ title, description, deadline, status })
        .eq('id', id)
        .select();

    if (error) {
        return res.status(500).json({ message: 'Failed to update task', error });
    }

    if (data.length === 0) {
        return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json({ message: 'Task updated successfully!', data });
};

// DELETE a task
const deleteTask = async (req, res) => {
    const { id } = req.params;

    const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id);

    if (error) {
        return res.status(500).json({ message: 'Failed to delete task', error });
    }

    res.status(200).json({ message: 'Task deleted successfully!' });
};

module.exports = { getTasks, createTask, updateTask, deleteTask };