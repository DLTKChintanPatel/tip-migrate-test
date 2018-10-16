// LINT_TAG 77EDBE7643B8FCA73344265E659221C4F1D5B6D4EFC610F77E59CCEFF7534993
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