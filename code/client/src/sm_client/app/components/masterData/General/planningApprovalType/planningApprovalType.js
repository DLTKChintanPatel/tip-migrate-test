// LINT_TAG 3598E47BE95144A7C872C0646F7DAAF2C96FDFBC7FA5C776BC506BDB8908E8B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import planningApprovalTypeComponent from './planningApprovalType.component';
import planningApprovalTypeService from './planningApprovalType.svc';
import planningApprovalTypeDomain from './planningApprovalType.domain';
import planningApprovalTypeQuery from './planningApprovalTypeQuery/planningApprovalTypeQuery';
import planningApprovalTypeList from './planningApprovalTypeList/planningApprovalTypeList';
import planningApprovalTypeFormView from './planningApprovalTypeFormView/planningApprovalTypeFormView';

import messageDialogboxService from '../../../../components/messageDialogBox/messageDialogBox';

let planningApprovalType = angular.module( 'app.planningapprovaltype', [
    'ui.router',
    'ui.bootstrap',
    planningApprovalTypeQuery.name,
    planningApprovalTypeList.name,
    planningApprovalTypeFormView.name,
    messageDialogboxService.name
] )
.config( ( $stateProvider, $urlRouterProvider )=>{
    $urlRouterProvider.otherwise( '/' );

    $stateProvider
        .state( 'app.planningapprovaltype', {
            abstract: true,
            url:      '/planningapprovaltype',
            template: '<planningapprovaltype></planningapprovaltype>'} );
} )
.directive( 'planningapprovaltype', planningApprovalTypeComponent )
.factory( 'planningApprovalTypeDomain', planningApprovalTypeDomain.factory )
.factory( 'planningApprovalTypeService', planningApprovalTypeService.factory );

export default planningApprovalType;