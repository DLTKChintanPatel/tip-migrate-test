// LINT_TAG 3E3E43BE382CC0DCA69952125284D84B14281BF5835CD20ABC18DE7E6B47ACCE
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
	'ui.router', 'dx', 'ngSanitize', 'app.common',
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
