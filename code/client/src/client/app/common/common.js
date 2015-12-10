import angular from 'angular';
import RestServiceProvider from './dataservice/restServiceProvider';
import DataService from './dataservice/dataService';
import UserService from './user/user.svc';
import './routerdebug/routerdebug.svc';


export default angular.module('app.common', [
    'ConsoleLogger'
]).provider('restService', RestServiceProvider)
    .service('dataService', DataService)
    .service('userService', UserService);

