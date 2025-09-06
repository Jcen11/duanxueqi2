import request from "@/utils/request";
export function Login(data) {
    return request({
        url: '/auth/login',
        method: 'post',
        data
    })
}