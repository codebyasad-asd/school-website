// This will stop the crash for Fee pages
exports.getFees = async (req, res) => {
    res.render('admin/fees', { title: 'Manage Fees' });
};

exports.createFee = async (req, res) => {
    res.redirect('/admin/fees');
};