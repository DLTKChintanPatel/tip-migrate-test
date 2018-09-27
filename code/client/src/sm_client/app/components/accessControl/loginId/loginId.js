// LINT_TAG B05E7080712047B77216945C81AA0CF7E32F2F4F8A459E3B4BA2DAA0609580BA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import loginIdComponent from './loginId.component';
import 'angular-sanitize';
import loginIdService from './loginId.svc';
import loginIdQuery from './loginIdQuery/loginIdQuery';
import loginIdList from './loginIdList/loginIdList';
import loginIdDomain from './loginId.domain';
import loginIdDetails from './loginIdDetails/loginIdDetails'
import currentBusinessUnit from './currentBusinessUnit/currentBusinessUnit'
import loginIdSupplierAccess from './loginIdSupplierAccess/loginIdSupplierAccess';
import securityGroupList from './securityGroupList/securityGroupList';
import exportLicenseList from './exportLicenseList/exportLicenseList';

import 'angular-ui-sortable';

let loginId = angular.module('app.accessControl.loginId', [
    'ui.router',
    'ui.bootstrap',
    loginIdQuery.name,
    loginIdList.name,
    loginIdDetails.name,
    currentBusinessUnit.name,
    loginIdSupplierAccess.name,
    securityGroupList.name,
    exportLicenseList.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid', {
                abstract: true,
                url: '/loginid',
                template: '<loginid></loginid>'
            });
    })
.directive('loginid', loginIdComponent)
.factory('loginIdDomain', loginIdDomain.factory)
.factory('loginIdService', loginIdService.factory);
export default loginId;
