// LINT_TAG 7774E6DCE4ABE68EA70699EF09B67498A8791C58A3C6211A4F6546F401124C6F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupNcTypeRelComponent from './acSecurityGroupNcTypeRel.component';
import acSecurityGroupNcTypeRelService from './acSecurityGroupNcTypeRel.svc';

let acSecurityGroupNcTypeRel = angular.module( 'acsecuritygroupnctyperel', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupnctyperel', {
                //"abstract": true,
                "url":      '/acsecuritygroupnctyperel',
                "template": '<acsecuritygroupnctyperel></acsecuritygroupnctyperel>'
            } );
    } )
    .directive( 'acsecuritygroupnctyperel', acSecurityGroupNcTypeRelComponent )
    .factory( 'acSecurityGroupNcTypeRelService', acSecurityGroupNcTypeRelService.factory );
export default acSecurityGroupNcTypeRel;