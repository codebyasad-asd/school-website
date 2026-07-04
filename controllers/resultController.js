// Basic result controller to allow server startup
exports.getMyResults = (req, res) => {
  res.send('My results page');
};
exports.getAllResults = (req, res) => {
  res.send('All results');
};
exports.createResult = (req, res) => {
  res.send('Create result');
};
exports.updateResult = (req, res) => {
  res.send('Update result');
};
exports.deleteResult = (req, res) => {
  res.send('Delete result');
};
exports.getStudentResults = (req, res) => {
  res.send('Student results page');
};
// This will stop the crash for Result pages
exports.getResults = async (req, res) => {
    res.render('admin/results', { title: 'Manage Results' });
};

exports.createResult = async (req, res) => {
    res.redirect('/admin/results');
};