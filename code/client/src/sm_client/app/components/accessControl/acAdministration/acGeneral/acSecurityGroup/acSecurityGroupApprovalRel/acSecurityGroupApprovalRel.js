// LINT_TAG EDC7CD874B890DAF056EE394EC1D4397715A09332CC742454F11A2C3DB922510
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupApprovalRelComponent from './acSecurityGroupApprovalRel.component';
import acSecurityGroupApprovalRelService from './acSecurityGroupApprovalRel.svc';
import reassigneeFIndForm from '../../../../../common/reassigneeFindForm/reassigneeFindForm';

let acSecurityGroupApprovalRel = angular.module( 'acsecuritygroupapprovalrel', [
    'ui.router',
    'ui.bootstrap',
    'reassigneefindform'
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