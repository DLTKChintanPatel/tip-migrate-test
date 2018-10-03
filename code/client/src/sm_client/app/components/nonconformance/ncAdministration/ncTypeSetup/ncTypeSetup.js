// LINT_TAG 9F3DB5488AB52726C34BE06FBEA90B8F475DF0C24F9FEB0172BE013B90814EE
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
import ncTypeSetupApprovalGroup from './ncTypeSetupApprovalGroup/ncTypeSetupApprovalGroup';
import ncTypeSetupTaskPlanTemplate from './ncTypeSetupTaskPlanTemplate/ncTypeSetupTaskPlanTemplate';
import ncTypeSetupCATypeRelation from './ncTypeSetupCATypeRelation/ncTypeSetupCATypeRelation';
import ncTypeSetupProcessReportTypeRelation from './ncTypeSetupProcessReportTypeRelation/ncTypeSetupProcessReportTypeRelation';
import ncTypeSetupCauseCodeRelation from './ncTypeSetupCauseCodeRelation/ncTypeSetupCauseCodeRelation';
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
    ncTypeSetupApprovalGroup.name,
    ncTypeSetupTaskPlanTemplate.name,
    ncTypeSetupCATypeRelation.name,
    ncTypeSetupProcessReportTypeRelation.name,
    ncTypeSetupComments.name,
    ncTypeSetupEscalation.name,
    ncTypeSetupHistory.name,
    ncTypeSetupCauseCodeRelation.name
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