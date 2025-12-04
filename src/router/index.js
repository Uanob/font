// đây là nơi cấu hình đường đi hiển thị giao diện cho tuyến đường hay được hiểu là thiết lập mỗi đường dẫn đó sẽ hiển thị thông tin nào

import Login from '../pages/LoginPage'
import Register from '../pages/RegisterPage'
import Home from '../pages/HomePage'
import ProductList from '../pages/ProductList';
import ProductDetails from '../pages/ProductDetails';

const initRoute = [
    {
        path:'/',element:Home,layout:''
    },
    {
        path:'/login',element:Login,layout:null
    },
    {
        path:'/register',element:Register,layout:null
    },
    {
        path:'/productlist',element:ProductList,layout:''
    },
    {
        path:'/productdetails/:id?',element:ProductDetails,layout:''
    },
];

export {initRoute}