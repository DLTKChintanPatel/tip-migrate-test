// LINT_TAG 5BC7DD2BF8DAF8D8BC5F8F9778B18F2E03BB7DC0FED6EA69704882B3EEDC0746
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