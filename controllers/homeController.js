exports.getHomePage = (req, res) => {
    res.render("home/index", {
        title: "LocalSetu | Connect Locally"
    });
};