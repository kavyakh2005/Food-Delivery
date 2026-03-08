// const ImageKit = require('@imagekit/nodejs')
const ImageKit = require("imagekit");

const imageKit = new ImageKit({
    publicKey : /*process.env.PUBLIC_KEY*/ "public_d/LcjJfAbMXw3PfsxSezUm6Bw/0=",
    privateKey :"private_RTLLam0NtzNp2Q/7FsPWx8DxQm4=",
    urlEndpoint :  "https://ik.imagekit.io/q90fruuf0"
})

async function uploadFile(file,fileName){
    const result = await imageKit.upload({
        file:file, //required
        fileName : fileName,  //required

    })

    return result;  //Return the Url of the uploaded File
}

module.exports = {uploadFile}