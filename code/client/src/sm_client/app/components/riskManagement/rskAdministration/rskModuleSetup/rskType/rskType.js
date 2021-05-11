// LINT_TAG D4AC0904F459318AEBF4680940F66AD9A45D419F9B21B3F5016E12FFDA667F9F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeComponent from './rskType.component';
import rskTypeService from './rskType.svc';
import rskTypeDomain from './rskType.domain';
import rskTypeList from './rskTypeList/rskTypeList';
import activation from './activation/activation';
import integration from './integration/integration';
import codeUsage from './codeUsage/codeUsage';
import rskPopUp from './rskPopUp/rskPopUp';
import validation from './validation/validation';
import uiConfig from './uiConfig/uiConfig';
import voidRevisionReassignment from './voidRevisionReassignment/voidRevisionReassignment';
import rskTypeRelations from './rskTypeRelations/rskTypeRelations';
import rskTypeRelApprovalGroup from './rskTypeRelations/rskTypeRelApprovalGroup/rskTypeRelApprovalGroup';
import rskTypeRelCauseCode from './rskTypeRelations/rskTypeRelCauseCode/rskTypeRelCauseCode';
import rskTypeRelCorrectiveAction from './rskTypeRelations/rskTypeRelCorrectiveAction/rskTypeRelCorrectiveAction';
import rskTypeRelDefectLocation from './rskTypeRelations/rskTypeRelDefectLocation/rskTypeRelDefectLocation';
import rskTypeRelFactoryCode from './rskTypeRelations/rskTypeRelFactoryCode/rskTypeRelFactoryCode';
import rskTypeRelProcessCode from './rskTypeRelations/rskTypeRelProcessCode/rskTypeRelProcessCode';
import rskTypeRelStandardText from './rskTypeRelations/rskTypeRelStandardText/rskTypeRelStandardText';
import rskTypeRelTaskPlanTemplate from './rskTypeRelations/rskTypeRelTaskPlanTemplate/rskTypeRelTaskPlanTemplate';
import rskTypeRelCategoryCode from './rskTypeRelations/rskTypeRelCategoryCode/rskTypeRelCategoryCode';
import rskTypeRelReportType from './rskTypeRelations/rskTypeRelReportType/rskTypeRelReportType';
import rskTypeComments from './rskTypeComments/rskTypeComments';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';
import notificationTemplateFindForm from '../../../../common/notificationTemplateFindForm/notificationTemplateFindForm';
import rskNotifications from './rskNotifications/rskNotifications';

let rskType = angular.module('app.rskType', [
    'ui.router',
    'ui.bootstrap',
    rskTypeList.name,
    activation.name,
    integration.name,
    codeUsage.name,
    rskPopUp.name,
    validation.name,
    voidRevisionReassignment.name,
    uiConfig.name,
    rskTypeRelations.name,
    rskTypeRelApprovalGroup.name,
    rskTypeRelCauseCode.name,
    rskTypeRelCorrectiveAction.name,
    rskTypeRelDefectLocation.name,
    rskTypeRelFactoryCode.name,
    rskTypeRelProcessCode.name,
    rskTypeRelStandardText.name,
    rskTypeRelTaskPlanTemplate.name,
    rskTypeRelCategoryCode.name,
    rskTypeComments.name,
    messageDialogBox.name,
    notificationTemplateFindForm.name,
    rskTypeRelReportType.name,
    rskNotifications.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype', {
                "abstract": true,
                "url":      '/rsktype',
                "template": '<rsktype></rsktype>'
            });
    })
    .directive('rsktype', rskTypeComponent)
    .factory('rskTypeDomain', rskTypeDomain.factory)
    .factory('rskTypeService', rskTypeService.factory);

export default rskType;
