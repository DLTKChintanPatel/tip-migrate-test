// LINT_TAG FDBAC8ED4295DBFE3041E762C41D9851488CA682B9D0EF6E9C5614F819745551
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