// thiết lập api cho page hay được hiểu là nơi gọi resquest lên server
import axios from 'axios'
import React from 'react'

API_URL = import.meta.env.VITE_API_URL

const req = axios.create({baseURL:""})

export const get = async (params,options) => {
  const res = await req.get(params,options)
  return res.data;
}

export default request