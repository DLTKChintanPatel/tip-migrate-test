// LINT_TAG AAB469A4356DE025898A7C0B3E6A035155E7C7A95D2D9DE1013EE299883D8F71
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