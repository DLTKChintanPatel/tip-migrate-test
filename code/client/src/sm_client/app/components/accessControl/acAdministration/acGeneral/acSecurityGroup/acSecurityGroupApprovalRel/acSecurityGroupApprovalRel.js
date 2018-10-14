// LINT_TAG 244E6BE893FDD0AE78FDD9AAB0406742417A12390EE6B0EE89EBE09AC2E8687
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupApprovalRelComponent from './acSecurityGroupApprovalRel.component';
import acSecurityGroupApprovalRelService from './acSecurityGroupApprovalRel.svc';

let acSecurityGroupApprovalRel = angular.module( 'acsecuritygroupapprovalrel', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupapprovalrel', {
                //"abstract": true,
                "url":      '/acsecuritygroupapprovalrel',
                "template": '<acsecuritygroupapprovalrel></acsecuritygroupapprovalrel>'
            } );
    } )
    .directive( 'acsecuritygroupapprovalrel', acSecurityGroupApprovalRelComponent )
    .factory( 'acSecurityGroupApprovalRelService', acSecurityGroupApprovalRelService.factory );
export default acSecurityGroupApprovalRel;