import App from '../App'
import Start from '../page/start'
import Home from '../page/home'
import Item from '../page/item'
import Score from '../page/score'
import QuestionBank from '../page/questionbank'
import QuestionPractice from '../page/questionpractice'
import Login from '../page/auth/Login'
import UserCenter from '../page/user/UserCenter'

export default [{
    path: '/',
    component: App,
    children: [{
        path: '',
        component: Login
    }, {
        path: '/start',
        component: Start
    }, {
        path: '/home',
        component: Home
    }, {
        path: '/item',
        component: Item
    }, {
        path: '/score',
        component: Score
    }, {
        path: '/questionbank',
        component: QuestionBank
    }, {
        path: '/questionpractice',
        component: QuestionPractice
    }, {
        path: '/usercenter',
        component: UserCenter
    }]
}]