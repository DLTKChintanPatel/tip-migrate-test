// LINT_TAG F4173374B27B4813A4AFE79793438DE5863A022E96D71DDDBC3B79E03E9B3E04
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
