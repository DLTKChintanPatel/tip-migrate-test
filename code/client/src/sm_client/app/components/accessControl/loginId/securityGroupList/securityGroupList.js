// LINT_TAG 545C12D19E232AAE581B7D32273DAF5F0DE870D013790F442623915EFCAA1F48
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import securityGroupListComponent from './securityGroupList.component';
import securityGroupListService from './securityGroupList.svc';
import securityGroupFindForm from './../../../common/securityGroupFindForm/securityGroupFindForm'

let loginIdSecurityGroupList = angular.module('loginIdSecurityGroupList', [
    'ui.router','dx','ngSanitize',
    securityGroupFindForm.name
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