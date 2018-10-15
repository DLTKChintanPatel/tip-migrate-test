// LINT_TAG C01ED762FF3147755830470DAF7562B88A8B63FC51AE50A1EBC56F9059D1125D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupQueryComponent from './acSecurityGroupQuery.component';
import acSecurityGroupQueryService from './acSecurityGroupQuery.svc';

let acSecurityGroupquery = angular.module( 'acsecuritygroupquery', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupquery', {
                //"abstract": true,
                "url":      '/acsecuritygroupquery',
                "template": '<acsecuritygroupquery></acsecuritygroupquery>'
            } );
    } )
    .directive( 'acsecuritygroupquery', acSecurityGroupQueryComponent )
    .factory( 'acSecurityGroupQueryService', acSecurityGroupQueryService.factory );
export default acSecurityGroupquery;