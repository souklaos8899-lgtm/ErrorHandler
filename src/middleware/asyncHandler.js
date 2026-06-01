
//asyncHandler มีหน้าที่ “จับ error ของ async function อัตโนมัติ”
const asyncHandler = (fn) => (req, res, next) => {    //fn คือ controller ที่ส่งเข้ามา   ตรงนี้ async(req,res,next)=>{     
    Promise.resolve(fn(req, res, next)).catch(next)   //เปลี่ยนค่าให้กลายเป็น Promise เพื่อจะได้ใช้ .catch(next) จับ error ของ async function ได้อัตโนมัติ
}


module.exports = asyncHandler