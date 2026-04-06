const auth =(req, res, next) => {
    if(req.session.user){
        return res.status(401).send("User not logged in");      
    }
    next();
}
module.exports = { auth };