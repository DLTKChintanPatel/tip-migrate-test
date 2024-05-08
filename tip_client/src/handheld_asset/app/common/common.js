import angular from 'angular';
import RestServiceProvider from './dataservice/restServiceProvider';
import DataService from './dataservice/dataService';
import UserService from './user/user.svc';
import './routerdebug/routerdebug.svc';
import 'gsklee/ngStorage';

export default angular.module('app.common', [
    'ConsoleLogger','ngStorage'
]).provider('restService', RestServiceProvider)
    .factory('dataService', DataService.factory)
    .factory('userService', UserService.factory);

