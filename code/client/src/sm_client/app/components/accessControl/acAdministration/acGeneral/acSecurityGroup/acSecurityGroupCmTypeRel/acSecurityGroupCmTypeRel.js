// LINT_TAG 3CAC0B4E628B39194040399B04A971815D4E001AAD5FD7872B8574809B1C2405
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupCmTypeRelComponent from './acSecurityGroupCmTypeRel.component';
import acSecurityGroupCmTypeRelService from './acSecurityGroupCmTypeRel.svc';

let acSecurityGroupCmTypeRel = angular.module('acSecurityGroupCmTypeRel', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.accesscontrol.acsecuritygroup.acsecuritygroupcmtyperel', {
                "url":      '/acsecuritygroupcmtyperel',
                "template": '<acsecuritygroupcmtyperel></acsecuritygroupcmtyperel>'
            });
    })
    .directive('acsecuritygroupcmtyperel', acSecurityGroupCmTypeRelComponent)
    .factory('acSecurityGroupCmTypeRelService', acSecurityGroupCmTypeRelService.factory);

export default acSecurityGroupCmTypeRel;