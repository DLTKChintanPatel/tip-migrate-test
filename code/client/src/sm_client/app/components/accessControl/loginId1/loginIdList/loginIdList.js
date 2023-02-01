// LINT_TAG D74BF42AB69425085BBA30C041B98323A9E0F247B69846F4091FC61677EDA13C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
