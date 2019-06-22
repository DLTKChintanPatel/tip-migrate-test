// LINT_TAG 45D56E4B6581CBD434B8C769BC270F73496C084A2BE240DFFD516F8F168642A5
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