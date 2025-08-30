import userModel from '../../models/userModel.js';

export const getUserData = async(req,res) =>{
    try {
        const userId = req.userId || req.body.userId; 
        const user = await userModel.findById(userId);

        if(!user){
            return res.json({success: false, message: "User not found."});
        }

        res.json({
            success: true,
            userData: {
                lastName: user.lastName,
                firstName: user.firstName,
                email: user.email,
                contactNumber: user.contactNumber,
                isAccountVerified: user.isAccountVerified,
                role: user.role
            }
        })
    } catch (error) {
        return res.json({success: false, message: error.message});
    }
}