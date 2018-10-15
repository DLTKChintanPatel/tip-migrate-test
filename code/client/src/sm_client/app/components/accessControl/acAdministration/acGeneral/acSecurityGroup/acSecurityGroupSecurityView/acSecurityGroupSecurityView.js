// LINT_TAG FF66486E1AD247DCCAE4798E78B8810A93B0E7C1AAE7DFE47794953F0E543156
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