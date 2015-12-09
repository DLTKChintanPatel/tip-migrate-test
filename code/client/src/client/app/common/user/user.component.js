'use strict';
import angular from 'angular';
import UserService from './user.svc.js';



export default angular.module('app.user', [])
    .service('UserService', UserService);
