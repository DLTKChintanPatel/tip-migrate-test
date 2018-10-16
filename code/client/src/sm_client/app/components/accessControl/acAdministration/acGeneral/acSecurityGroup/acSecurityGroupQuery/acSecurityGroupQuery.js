// LINT_TAG CEFB91949F0B4C276D125F66F6331FFAE308AB6B972D7FB494CAE3EEC8825D99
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