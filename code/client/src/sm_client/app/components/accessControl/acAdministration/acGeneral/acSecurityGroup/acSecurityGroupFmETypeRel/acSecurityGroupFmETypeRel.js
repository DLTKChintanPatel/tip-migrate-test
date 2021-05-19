// LINT_TAG 70E4668847215FBB0136C25F67CD3A8DF7F6401AB14566D6F452068BF166A61C
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupFmeTypeRelComponent from './acSecurityGroupFmeTypeRel.component';
import acSecurityGroupFmeTypeRelService from './acSecurityGroupFmeTypeRel.svc';

let acSecurityGroupFmeTypeRel = angular.module('acSecurityGroupFmeTypeRel', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.accesscontrol.acsecuritygroup.acsecuritygroupfmetyperel', {
                "url":      '/acsecuritygroupfmetyperel',
                "template": '<acsecuritygroupfmetyperel></acsecuritygroupfmetyperel>'
            });
    })
    .directive('acsecuritygroupfmetyperel', acSecurityGroupFmeTypeRelComponent)
    .factory('acSecurityGroupFmeTypeRelService', acSecurityGroupFmeTypeRelService.factory);

export default acSecurityGroupFmeTypeRel;