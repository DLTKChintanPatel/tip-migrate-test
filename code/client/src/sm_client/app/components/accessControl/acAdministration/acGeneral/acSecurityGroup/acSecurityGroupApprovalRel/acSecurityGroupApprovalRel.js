// LINT_TAG C99BC09A4E3B80590BFB47B847BE69EEB9087ED186AA018F89D5A633B87CC740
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