// LINT_TAG 3942233D0ABD079C03F61E770780198CC774FD76D8DC6DFF54C1C93A2EA402B8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupAmTypeRelComponent from './acSecurityGroupAmTypeRel.component';
import acSecurityGroupAmTypeRelService from './acSecurityGroupAmTypeRel.svc';

let acSecurityGroupAmTypeRel = angular.module( 'acsecuritygroupamtyperel', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupamtyperel', {
                //"abstract": true,
                "url":      '/acsecuritygroupamtyperel',
                "template": '<acsecuritygroupamtyperel></acsecuritygroupamtyperel>'
            } );
    } )
    .directive( 'acsecuritygroupamtyperel', acSecurityGroupAmTypeRelComponent )
    .factory( 'acSecurityGroupAmTypeRelService', acSecurityGroupAmTypeRelService.factory );
export default acSecurityGroupAmTypeRel;