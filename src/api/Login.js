import request from "@/utils/request";
export function Login(data) {
    return request({
        url: '/auth/login',
        method: 'post',
        data
    })
}
export function Register(data) {
    return request({
        url: '/auth/register',
        method: 'post',
        data
    })
}

export function getUserInfo(phone) {
    return request({
        url: `/user/info/${phone}`,
        method: 'get'
    })
}