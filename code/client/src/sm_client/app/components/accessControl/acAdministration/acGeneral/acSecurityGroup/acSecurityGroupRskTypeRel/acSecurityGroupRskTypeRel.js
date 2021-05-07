// LINT_TAG 70E4668847215FBB0136C25F67CD3A8DF7F6401AB14566D6F452068BF166A61C
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupRskTypeRelComponent from './acSecurityGroupRskTypeRel.component';
import acSecurityGroupRskTypeRelService from './acSecurityGroupRskTypeRel.svc';

let acSecurityGroupRskTypeRel = angular.module('acSecurityGroupRskTypeRel', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.accesscontrol.acsecuritygroup.acsecuritygroupfmetyperel', {
                "url":      '/acsecuritygrouprsktyperel',
                "template": '<acsecuritygrouprsktyperel></acsecuritygrouprsktyperel>'
            });
    })
    .directive('acsecuritygrouprsktyperel', acSecurityGroupRskTypeRelComponent)
    .factory('acSecurityGroupRskTypeRelService', acSecurityGroupRskTypeRelService.factory);

export default acSecurityGroupRskTypeRel;