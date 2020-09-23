// LINT_TAG 70E4668847215FBB0136C25F67CD3A8DF7F6401AB14566D6F452068BF166A61C
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupApqTypeRelComponent from './acSecurityGroupApqTypeRel.component';
import acSecurityGroupApqTypeRelService from './acSecurityGroupApqTypeRel.svc';

let acSecurityGroupApqTypeRel = angular.module('acSecurityGroupApqTypeRel', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.accesscontrol.acsecuritygroup.acsecuritygroupapqtyperel', {
                "url":      '/acsecuritygroupapqtyperel',
                "template": '<acsecuritygroupapqtyperel></acsecuritygroupapqtyperel>'
            });
    })
    .directive('acsecuritygroupapqtyperel', acSecurityGroupApqTypeRelComponent)
    .factory('acSecurityGroupApqTypeRelService', acSecurityGroupApqTypeRelService.factory);

export default acSecurityGroupApqTypeRel;