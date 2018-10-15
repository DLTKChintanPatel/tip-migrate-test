// LINT_TAG 2C35E9B005D985892E4EB0B965E4EEDF305219D619894F0466A71740F9421467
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