// LINT_TAG 89F6B298F4470A1A38B49B0EC1B3DF13303FDE64C17966E13DD3F141E220225F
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
import ncTypeSetupDefectCodeRelation from './ncTypeSetupDefectCodeRelation/ncTypeSetupDefectCodeRelation';
import ncTypeSetupDispCodeRelation from './ncTypeSetupDispCodeRelation/ncTypeSetupDispCodeRelation';
import ncTypeSetupComments from './ncTypeSetupComments/ncTypeSetupComments';
import ncTypeSetupEscalation from './ncTypeSetupEscalation/ncTypeSetupEscalation';
import ncTypeSetupHistory from './ncTypeSetupHistory/ncTypeSetupHistory';
import ncTypeSetupNotifications from './ncTypeSetupNotifications/ncTypeSetupNotifications';
import notificationTemplateFindForm from '../../../common/notificationTemplateFindForm/notificationTemplateFindForm';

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
    ncTypeSetupCauseCodeRelation.name,
    ncTypeSetupDefectCodeRelation.name,
    ncTypeSetupDispCodeRelation.name,
    notificationTemplateFindForm.name,
    ncTypeSetupNotifications.name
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