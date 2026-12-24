import { v2 as cloudinary } from "cloudinary";
import fs from "node:fs/promises"
import { unlinkSync, existsSync} from "node:fs";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET // Click 'View API Keys' above to copy your API secret
});


const uploadOnCloudinary = async(localpath)=>{
    try {

        if(localpath){
            const response =await cloudinary.uploader.upload(localpath,{resource_type : "auto"})

            unlinkSync(localpath) 


            return response;
            
        }else{
            return null
        }
    } catch (error) {

        await fs.unlink(localpath)
        console.log("cloudinary error :", error)
    }
}

export {uploadOnCloudinary}