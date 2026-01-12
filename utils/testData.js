module.exports = {
  username: process.env.AA_USER || 'YOUR_EMAIL',
  password: process.env.AA_PASS || 'YOUR_PASSWORD',
  taskName: 'MessageBox_Task_01',
  taskDescription: 'Automation for Message Box Task',
  messageTitle: 'Hello from Automation',
  messageText: 'This is an automated message box.',
  // Optional: if the application displays an exact success message, set it here to assert precisely
  successMessage: ''
};

