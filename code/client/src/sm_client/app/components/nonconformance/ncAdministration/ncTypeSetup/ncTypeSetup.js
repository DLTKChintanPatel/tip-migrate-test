// LINT_TAG 2C284EF218DDC257D86FDD21BB2DB0A24F8490A91057AEC3D404741ECCACB6DB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import nctypesetupComponent from './ncTypeSetup.component.js';
import nctypesetupDomain from './ncTypeSetup.domain';
import nctypesetupService from './ncTypeSetup.svc';

import ncTypeSetupActivation from './ncTypeSetupActivation/ncTypeSetupActivation';
import ncTypeSetupUiConfig from './ncTypeSetupUiConfig/ncTypeSetupUiConfig';
import ncTypeSetupIntegration from './ncTypeSetupIntegration/ncTypeSetupIntegration';
import ncTypeSetupNcTypeList from './ncTypeSetupNcTypeList/ncTypeSetupNcTypeList';
import ncTypeSetupCodeUsage from './ncTypeSetupCodeUsage/ncTypeSetupCodeUsage';
import ncTypeSetupPopup from './ncTypeSetupPopup/ncTypeSetupPopup';
import ncTypeSetupValidation from './ncTypeSetupValidation/ncTypeSetupValidation';
import ncTypeSetupVoidRevReassign from './ncTypeSetupVoidRevReassign/ncTypeSetupVoidRevReassign';
// import ncTypeSetupApprovalGroup from './ncTypeSetupApprovalGroup/ncTypeSetupApprovalGroup';
// import ncTypeSetupTaskPlanTemplate from './ncTypeSetupTaskPlanTemplate/ncTypeSetupTaskPlanTemplate';
// import ncTypeSetupCATypeRelation from './ncTypeSetupCATypeRelation/ncTypeSetupCATypeRelation';
// import ncTypeSetupProcessReportTypeRelation from './ncTypeSetupProcessReportTypeRelation/ncTypeSetupProcessReportTypeRelation';
import ncTypeSetupComments from './ncTypeSetupComments/ncTypeSetupComments';
import ncTypeSetupEscalation from './ncTypeSetupEscalation/ncTypeSetupEscalation';
import ncTypeSetupHistory from './ncTypeSetupHistory/ncTypeSetupHistory';

let nctypesetup = angular.module( 'app.nctypesetup', [
    'ui.router',
    'ui.bootstrap',
    ncTypeSetupNcTypeList.name,
    ncTypeSetupActivation.name,
    ncTypeSetupUiConfig.name,
    ncTypeSetupIntegration.name,
    ncTypeSetupCodeUsage.name,
	ncTypeSetupPopup.name,
    ncTypeSetupValidation.name,
    ncTypeSetupVoidRevReassign.name,
    // ncTypeSetupApprovalGroup.name,
    // ncTypeSetupTaskPlanTemplate.name,
    // ncTypeSetupCATypeRelation.name,
    // ncTypeSetupProcessReportTypeRelation.name,
    ncTypeSetupComments.name,
    ncTypeSetupEscalation.name,
    ncTypeSetupHistory.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup', {
                //"abstract": true,
                "url":      '/nctypesetup',
                "template": '<nctypesetup></nctypesetup>'
            } );
    } )
    .directive( 'nctypesetup', nctypesetupComponent )
    .factory( 'nctypesetupdomain', nctypesetupDomain.factory )
    .factory( 'nctypesetupservice', nctypesetupService.factory );
export default nctypesetup;