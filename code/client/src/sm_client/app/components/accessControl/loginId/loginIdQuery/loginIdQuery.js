// LINT_TAG D145C4F4C3B447888988553439782756A4B3CFA4E29C5A2D0181D1A8314B43EF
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
