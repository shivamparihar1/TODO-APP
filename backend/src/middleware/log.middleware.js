const showLog = (req, res, next) => {
    const log = `time: ${new Date()}, request method: ${req.method}, request url: ${req.url}`;
    console.log(log);
    next();
}       

module.exports = showLog;