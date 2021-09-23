// LINT_TAG 70E4668847215FBB0136C25F67CD3A8DF7F6401AB14566D6F452068BF166A61C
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