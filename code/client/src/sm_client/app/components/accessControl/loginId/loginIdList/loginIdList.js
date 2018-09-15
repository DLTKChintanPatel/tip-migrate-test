// LINT_TAG 7210A2F89E613ED8946AF1252AAA5DA3A72F47F8752C87A76DAC7E34C4C84053
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import loginIdListComponent from './loginIdList.component';
import loginIdListService from './loginIdList.svc';

let loginIdList = angular.module('loginIdList', [
	'ui.router','dx','ngSanitize'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.loginidlist', {
                url: '/loginidlist',
                template: '<loginidlist></loginidlist>'
            });
    })
.directive('loginidlist', loginIdListComponent)
.factory('loginIdListService', loginIdListService.factory);

export default loginIdList;
