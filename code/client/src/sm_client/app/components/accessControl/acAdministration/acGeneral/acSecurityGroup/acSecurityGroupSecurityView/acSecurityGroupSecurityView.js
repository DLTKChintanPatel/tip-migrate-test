// LINT_TAG 27D4F5A9BA5DCF562788846792D8A8F497473E0D3C312B379A242018EC5E9CED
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