// LINT_TAG 72B0ADD0780D98BB5EF57102A44342CE79FA990725C2F9D9BC8F03B0B0827249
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