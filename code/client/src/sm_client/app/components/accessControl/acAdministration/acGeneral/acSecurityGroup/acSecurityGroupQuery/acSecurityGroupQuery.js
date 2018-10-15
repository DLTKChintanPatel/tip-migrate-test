// LINT_TAG 3B5ABBA1FB12ACC93C30BF98F0D8156E22AEC6B98B53A24479E484BA14A05A3C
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