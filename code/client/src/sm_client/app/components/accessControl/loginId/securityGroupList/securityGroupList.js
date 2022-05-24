// LINT_TAG 8BB2B1805DF111C39FAC890E8DC5527DA62C5C84CF775065D707FBA45FD9CCEA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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