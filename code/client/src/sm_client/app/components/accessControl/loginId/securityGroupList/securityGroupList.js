// LINT_TAG 49B6B492B8096268C68BD591D0A6DCA1F4B08058E7C6869956F61C652DC70FE5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import securityGroupListComponent from './securityGroupList.component';
import securityGroupListService from './securityGroupList.svc';

let loginIdSecurityGroupList = angular.module('loginIdSecurityGroupList', [
	'ui.router','dx','ngSanitize'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.loginidsecuritygrouplist', {
                url: '/loginidsecuritygrouplist',
                template: '<loginidsecuritygrouplist></loginidsecuritygrouplist>'
            });
    })
.directive('loginidsecuritygrouplist', securityGroupListComponent)
.factory('loginIdSecurityGroupListService', securityGroupListService.factory);

export default loginIdSecurityGroupList;