const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
let notes = [
  { id: 1, text: 'Learn how to send a GET request in Postman.' },
  { id: 2, text: 'Create a note with a POST request.' }
];
let nextId = 3;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to the home page!');
});

app.get('/about', (req, res) => {
  res.send('This is the about page.');
});

app.get('/services', (req, res) => {
  res.json([
    { name: 'API development', description: 'Build endpoints that let apps exchange data.' },
    { name: 'Data management', description: 'Organize and work with application data.' },
    { name: 'Authentication', description: 'Verify who a user is before granting access.' }
  ]);
});

app.get('/faq', (req, res) => {
  res.json([
    { question: 'What is a backend?', answer: 'The part of an application that handles data and application logic.' },
    { question: 'What is an API?', answer: 'A set of rules that lets software systems communicate.' },
    { question: 'What does GET do?', answer: 'GET requests information from a server.' }
  ]);
});

app.get('/team', (req, res) => {
  res.json([
    { role: 'Backend developer', responsibility: 'Builds server-side logic and APIs.' },
    { role: 'Frontend developer', responsibility: 'Builds the screens people use.' },
    { role: 'Database administrator', responsibility: 'Organizes and maintains application data.' }
  ]);
});

app.get('/products', (req, res) => {
  res.json([
    { id: 1, name: 'Notebook', price: 4.99 },
    { id: 2, name: 'Pen set', price: 2.49 },
    { id: 3, name: 'Backpack', price: 29.99 }
  ]);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'The server is running.' });
});

app.get('/courses', (req, res) => {
  res.json(['Node.js', 'Express.js']);
});

app.get('/courses/:id', (req, res) => {
  res.json({
    courseId: req.params.id,
    message: `You requested details for course ${req.params.id}.`,
    explanation: 'Express matched this URL to the /courses/:id route.',
    beginnerTip: 'The :id part is a route parameter. Its value is available as req.params.id.',
    tryNext: 'Change the number in the URL, for example /courses/2, and notice how courseId changes.'
  });
});

app.get('/notes', (req, res) => {
  res.json({
    message: 'Here are all saved notes.',
    total: notes.length,
    notes
  });
});

app.get('/notes/:id', (req, res) => {
  const note = notes.find((item) => item.id === Number(req.params.id));
  if (!note) {
    return res.status(404).json({
      error: 'Note not found.',
      message: `There is no note with id ${req.params.id}.`,
      hint: 'Use GET /notes to see the available note IDs.'
    });
  }
  res.json({
    message: 'The requested note was found.',
    note
  });
});

app.post('/notes', (req, res) => {
  const { text } = req.body || {};
  if (typeof text !== 'string' || text.trim() === '') {
    return res.status(400).json({
      error: 'A non-empty text field is required.',
      message: 'The note was not created because the request body is missing valid text.',
      example: { text: 'Write a useful note here.' }
    });
  }

  const note = { id: nextId++, text: text.trim() };
  notes.push(note);
  res.status(201).json({
    message: 'Note created successfully.',
    note,
    nextStep: `Try GET /notes/${note.id} to retrieve this note.`
  });
});

app.put('/notes/:id', (req, res) => {
  const note = notes.find((item) => item.id === Number(req.params.id));
  if (!note) {
    return res.status(404).json({
      error: 'Note not found.',
      message: `There is no note with id ${req.params.id} to update.`,
      hint: 'Use GET /notes to see the available note IDs.'
    });
  }

  const { text } = req.body || {};
  if (typeof text !== 'string' || text.trim() === '') {
    return res.status(400).json({
      error: 'A non-empty text field is required.',
      message: 'The note was not updated because the request body is missing valid text.',
      example: { text: 'Write the updated note here.' }
    });
  }

  note.text = text.trim();
  res.json({
    message: 'Note updated successfully.',
    note
  });
});

app.delete('/notes/:id', (req, res) => {
  const noteIndex = notes.findIndex((item) => item.id === Number(req.params.id));
  if (noteIndex === -1) {
    return res.status(404).json({
      error: 'Note not found.',
      message: `There is no note with id ${req.params.id} to delete.`,
      hint: 'Use GET /notes to see the available note IDs.'
    });
  }

  const [deletedNote] = notes.splice(noteIndex, 1);
  res.json({
    message: 'Note deleted successfully.',
    deletedNote,
    remainingNotes: notes.length
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});