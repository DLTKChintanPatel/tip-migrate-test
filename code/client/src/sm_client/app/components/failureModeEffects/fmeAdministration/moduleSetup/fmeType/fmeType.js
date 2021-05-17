// LINT_TAG BFE432CEB21A75EAA29E9909F9B6ACB3FB849C49301211A67AF355AC1DBF739A
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import fmeTypeService from './fmeType.svc';
import fmeTypeDomain from './fmeType.domain';
import fmeTypeComponent from './fmeType.component';
import fmeTypeList from './fmeTypeList/fmeTypeList';
import fmeTypeActivation from './fmeTypeActivation/fmeTypeActivation';
import fmeTypeIntegration from './fmeTypeIntegration/fmeTypeIntegration';
import fmeTypeValidation from './fmeTypeValidation/fmeTypeValidation';
import fmeTypeComments from './fmeTypeComments/fmeTypeComments';
import fmeTypeVoidRevisionReassignment from './fmeTypeVoidRevisionReassignment/fmeTypeVoidRevisionReassignment';
import fmeTypeRelations from './fmeTypeRelations/fmeTypeRelations';
import fmeTypeRelApprovalGroup from './fmeTypeRelations/fmeTypeRelApprovalGroup/fmeTypeRelApprovalGroup';
import fmeTypeRelProcessReport from './fmeTypeRelations/fmeTypeRelProcessReport/fmeTypeRelProcessReport';
import fmeTypeRelTaskPlanTemplate from './fmeTypeRelations/fmeTypeRelTaskPlanTemplate/fmeTypeRelTaskPlanTemplate';
import fmeTypeRelCaType from './fmeTypeRelations/fmeTypeRelCaType/fmeTypeRelCaType';
import fmeTypeNotifications from './fmeTypeNotifications/fmeTypeNotifications';
import fmeNotification from './fmeTypeNotifications/fmeNotification/fmeNotification';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';
import fmeTypeUiConfig from './uiConfig/uiConfig';

let fmeType = angular.module('app.fmeType', [
    'ui.router',
    'ui.bootstrap',
    fmeTypeList.name,
    fmeTypeActivation.name,
    fmeTypeIntegration.name,
    fmeTypeValidation.name,
    fmeTypeComments.name,
    fmeTypeVoidRevisionReassignment.name,
    fmeTypeRelations.name,
    fmeTypeRelApprovalGroup.name,
    fmeTypeRelTaskPlanTemplate.name,
    fmeTypeRelProcessReport.name,
    fmeTypeRelCaType.name,
    fmeTypeNotifications.name,
    fmeNotification.name,
    messageDialogBox.name,
    fmeTypeUiConfig.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype', {
                "abstract": true,
                "url":      '/fmetype',
                "template": '<fmetype></fmetype>'
            });
    })
    .directive('fmetype', fmeTypeComponent)
    .factory('fmeTypeDomain', fmeTypeDomain.factory)
    .factory('fmeTypeService', fmeTypeService.factory);

export default fmeType;
