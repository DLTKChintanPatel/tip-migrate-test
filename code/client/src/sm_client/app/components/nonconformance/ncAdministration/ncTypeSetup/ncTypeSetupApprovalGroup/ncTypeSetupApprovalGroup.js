// LINT_TAG C6F3360734AF50EA1AD2BE9C0D598751FA210502E8C73B4E470525BF85C7181C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupApprovalGroupComponent from './ncTypeSetupApprovalGroup.component';
import ncTypeSetupApprovalGroupService from './ncTypeSetupApprovalGroup.svc';
import dispositionCodeFindForm from '../../../../common/dispositionCodeFindForm/dispositionCodeFindForm';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';

let nctypesetupapprovalgroup = angular.module( 'nctypesetupapprovalgroup', [
    'ui.router',
    'ui.bootstrap', 'dispositioncodefindform',
    'locationfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupapprovalgroup', {
                "url":      '/approvalgroup',
                "template": '<nctypesetupapprovalgroup></nctypesetupapprovalgroup>'
            } );
    } )
    .directive( 'nctypesetupapprovalgroup', ncTypeSetupApprovalGroupComponent )
    .factory( 'ncTypeSetupApprovalGroupService', ncTypeSetupApprovalGroupService.factory );
export default nctypesetupapprovalgroup;