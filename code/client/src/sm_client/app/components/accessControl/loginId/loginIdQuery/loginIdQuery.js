'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import loginIdQueryComponent from './loginIdQuery.component';
import loginIdQueryService from './loginIdQuery.svc';

let loginIdQuery = angular.module('loginIdQuery', [
	'ui.router','dx','ngSanitize'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.loginidquery', {
                url: '/loginidquery',
                template: '<loginidquery></loginidquery>'
            });
    })
.directive('loginidquery', loginIdQueryComponent)
.factory('loginIdQueryService', loginIdQueryService.factory);

export default loginIdQuery;