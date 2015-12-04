import angular from 'angular';
import User from './user/user';
import './routerdebug/routerdebug.svc';


export default angular.module('app.common', [
	User.name,
    'ConsoleLogger'
]);

