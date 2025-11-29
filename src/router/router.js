import App from '../App'
import Start from '../page/start'
import Home from '../page/home'
import Item from '../page/item'
import Score from '../page/score'

export default [{
    path: '/',
    component: App,
    children: [{
        path: '',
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
    }]
}]