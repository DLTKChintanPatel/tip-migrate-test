// LINT_TAG ACBFCBA3482769CA159C8150C7C9E67069C76883A8A1675B50FDE103685B8BF1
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