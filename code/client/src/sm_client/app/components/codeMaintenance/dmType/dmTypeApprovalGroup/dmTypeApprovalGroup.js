// LINT_TAG 6E7861A4FEF875EA254F44E02894052C7F64E3FADD0CF247CB6C4DA1AE0160A5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeApprovalGroupComponent from './dmTypeApprovalGroup.component';
import dmTypeApprovalGroupService from './dmTypeApprovalGroup.svc';
import dispositionCodeFindForm from '../../../../common/dispositionCodeFindForm/dispositionCodeFindForm';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import reassigneeFIndForm from '../../../../common/reassigneeFindForm/reassigneeFindForm';

let dmtypeapprovalgroup = angular.module( 'dmtypeapprovalgroup', [
    'ui.router',
    'ui.bootstrap', 
    'dispositioncodefindform',
    'locationfindform',
    'reassigneefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypeapprovalgroup', {
                "url":      '/approvalgroup',
                "template": '<dmtypeapprovalgroup></dmtypeapprovalgroup>'
            } );
    } )
    .directive( 'dmtypeapprovalgroup', dmTypeApprovalGroupComponent )
    .factory( 'dmTypeApprovalGroupService', dmTypeApprovalGroupService.factory );
export default dmtypeapprovalgroup;