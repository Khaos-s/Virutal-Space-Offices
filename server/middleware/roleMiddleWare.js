const authorizeRole = (...roles) => (req,res,next) => {
    
    const userRole = req.userRole;

    if(!roles.includes(userRole)){
        return res.status(403).json({success: false, message: 'Access Denied!'});
    }
    next();
};

export default authorizeRole;