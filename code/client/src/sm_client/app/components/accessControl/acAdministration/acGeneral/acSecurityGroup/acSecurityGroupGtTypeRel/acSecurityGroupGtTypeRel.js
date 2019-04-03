// LINT_TAG 45D56E4B6581CBD434B8C769BC270F73496C084A2BE240DFFD516F8F168642A5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupGtTypeRelComponent from './acSecurityGroupGtTypeRel.component';
import acSecurityGroupGtTypeRelService from './acSecurityGroupGtTypeRel.svc';

let acSecurityGroupGtTypeRel = angular.module( 'acsecuritygroupgttyperel', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupgttyperel', {
                //"abstract": true,
                "url":      '/acsecuritygroupgttyperel',
                "template": '<acsecuritygroupgttyperel></acsecuritygroupgttyperel>'
            } );
    } )
    .directive( 'acsecuritygroupgttyperel', acSecurityGroupGtTypeRelComponent )
    .factory( 'acSecurityGroupGtTypeRelService', acSecurityGroupGtTypeRelService.factory );
export default acSecurityGroupGtTypeRel;