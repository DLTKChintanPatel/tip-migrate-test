// LINT_TAG 5DD461D978E424D0B3E8C91344A6CB750FA9D650A3F3C3B0DB3873FE3CE72D9D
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
