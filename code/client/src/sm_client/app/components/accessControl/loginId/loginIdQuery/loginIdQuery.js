// LINT_TAG 3284ED72DA17F3D1EEC64A20550B31DAE77C3C42AF46ACAB6C5465B4B36EBA36
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import loginIdQueryComponent from './loginIdQuery.component';
import loginIdQueryService from './loginIdQuery.svc';
import securityGroupFindForm from './../../../common/securityGroupFindForm/securityGroupFindForm'

let loginIdQuery = angular.module('loginIdQuery', [
	'ui.router','dx','ngSanitize',
    securityGroupFindForm.name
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
