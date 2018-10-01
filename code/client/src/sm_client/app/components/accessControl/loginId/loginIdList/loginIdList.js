// LINT_TAG C7DF6B8FE9FCCAF4D6A9E6EB64D311819F833CB3F50B628568DE3202D1AD244A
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
