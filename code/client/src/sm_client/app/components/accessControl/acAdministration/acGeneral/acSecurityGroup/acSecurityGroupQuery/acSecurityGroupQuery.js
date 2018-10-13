// LINT_TAG EAFBC34CB12BA8CD63E832CFA0F12D311EAF29B353E7CE61160535976DED93D1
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