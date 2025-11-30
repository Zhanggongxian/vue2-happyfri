import App from '../App'

export default [{
    path: '/',
    component: App,
    children: [{
        path: '',
        component: r => require.ensure([], () => r(require('../page/login')), 'login')
    }, {
        path: '/home',
        component: r => require.ensure([], () => r(require('../page/home')), 'home')
    }, {
        path: '/item',
        component: r => require.ensure([], () => r(require('../page/item')), 'item')
    }, {
        path: '/score',
        component: r => require.ensure([], () => r(require('../page/score')), 'score')
    }, {
        path: '/start',
        component: r => require.ensure([], () => r(require('../page/start')), 'start')
    }, {
        path: '/profile',
        component: r => require.ensure([], () => r(require('../page/profile')), 'profile')
    }, {
        path: '/questionBank',
        component: r => require.ensure([], () => r(require('../page/questionBank')), 'questionBank')
    }, {
        path: '/questionBank/:bankId/question/:questionIndex',
        component: r => require.ensure([], () => r(require('../page/question')), 'question')
    }, {
        path: '/favorites',
        component: r => require.ensure([], () => r(require('../page/favorites')), 'favorites')
    }, {
        path: '/wrongQuestions',
        component: r => require.ensure([], () => r(require('../page/wrongQuestions')), 'wrongQuestions')
    }]
}]