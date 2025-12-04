// đây sẽ là nơi xử lý các dữ liệu được trả về khi gọi trong utils/resquest.js

import * as request from '../utils/request'

export const auth = async (query , type) =>{
    try {
        const res = await request.get('', {
            params:{
                query,
                type
            }
        })
        return res
    } catch (error) {
        console.log(error)
    }
}