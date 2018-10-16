// LINT_TAG C65F658C567A98FF93D10EBB6EE8D8193A2FEE35D1820CA81350E7BE7C0FC6D1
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