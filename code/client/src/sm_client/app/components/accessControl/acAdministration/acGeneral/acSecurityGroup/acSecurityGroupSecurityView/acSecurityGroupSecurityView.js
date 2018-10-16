// LINT_TAG 845432AE0EB50621D4432DEA9FA16D0F8ABB3B52B1007797F201439EDE8F8A21
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupSecurityViewComponent from './acSecurityGroupSecurityView.component';
import acSecurityGroupSecurityViewService from './acSecurityGroupSecurityView.svc';

let acSecurityGroupSecurityView = angular.module( 'acsecuritygroupsecurityview', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupsecurityview', {
                //"abstract": true,
                "url":      '/acsecuritygroupsecurityview',
                "template": '<acsecuritygroupsecurityview></acsecuritygroupsecurityview>'
            } );
    } )
    .directive( 'acsecuritygroupsecurityview', acSecurityGroupSecurityViewComponent )
    .factory( 'acSecurityGroupSecurityViewService', acSecurityGroupSecurityViewService.factory );
export default acSecurityGroupSecurityView;