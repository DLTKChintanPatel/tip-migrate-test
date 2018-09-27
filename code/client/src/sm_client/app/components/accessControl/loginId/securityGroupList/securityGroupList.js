// LINT_TAG CB93343ADC052CF408ED3287A617E1D225E5001E25C52CCFD67E8AD7293E3322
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