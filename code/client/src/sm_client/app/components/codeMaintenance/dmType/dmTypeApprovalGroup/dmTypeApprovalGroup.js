// LINT_TAG 2DE821F1FAAFB04417B8A2B83430FFB02579F07B89DF50E4E6A475EAF4EA2EA2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeApprovalGroupComponent from './dmTypeApprovalGroup.component';
import dmTypeApprovalGroupService from './dmTypeApprovalGroup.svc';
import openLoginIdFindForms from '../../../common/loginIdFindForm/loginIdFindForm';
import openPersonApprovalGroupModals from '../../../common/reassigneeFindForm/reassigneeFindForm';
let dmtypeapprovalgroup = angular.module( 'dmtypeapprovalgroup', [
    'ui.router',
    'ui.bootstrap',
    'dispositioncodefindform',
    'locationfindform',
    'reassigneefindform', openLoginIdFindForms.name, openPersonApprovalGroupModals.name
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