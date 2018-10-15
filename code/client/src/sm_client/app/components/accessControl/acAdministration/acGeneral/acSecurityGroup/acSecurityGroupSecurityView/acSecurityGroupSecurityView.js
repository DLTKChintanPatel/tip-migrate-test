// LINT_TAG 34EC71B82523785A548EE3CA9150E4751D2A041CCE392181DA668D98B8790E7E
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