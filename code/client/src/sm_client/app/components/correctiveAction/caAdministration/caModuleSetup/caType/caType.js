// LINT_TAG 5FDB3BA980EB9F00694987CE35CEE4746AF63C56DA38AE82E248B46D3EF7727C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import caTypeComponent from './caType.component';
import caTypeService from './caType.svc';
import caTypeDomain from './caType.domain';
import caTypeList from './caTypeList/caTypeList';
import activation from './activation/activation';
import integration from './integration/integration';
import codeUsage from './codeUsage/codeUsage';
import caPopUp from './caPopUp/caPopUp';
import escalation from './escalation/escalation';
import validation from './validation/validation';
import uiConfig from './uiConfig/uiConfig';
import voidRevisionReassignment from './voidRevisionReassignment/voidRevisionReassignment';
import caTypeRelations from './caTypeRelations/caTypeRelations';
import caTypeRelApprovalGroup from './caTypeRelations/caTypeRelApprovalGroup/caTypeRelApprovalGroup';
import caTypeRelCauseCode from './caTypeRelations/caTypeRelCauseCode/caTypeRelCauseCode';
import caTypeRelCorrectiveAction from './caTypeRelations/caTypeRelCorrectiveAction/caTypeRelCorrectiveAction';
import caTypeRelDefectLocation from './caTypeRelations/caTypeRelDefectLocation/caTypeRelDefectLocation';
import caTypeRelFactoryCode from './caTypeRelations/caTypeRelFactoryCode/caTypeRelFactoryCode';
import caTypeRelProcessCode from './caTypeRelations/caTypeRelProcessCode/caTypeRelProcessCode';
import caTypeRelStandardText from './caTypeRelations/caTypeRelStandardText/caTypeRelStandardText';
import caTypeRelTaskPlanTemplate from './caTypeRelations/caTypeRelTaskPlanTemplate/caTypeRelTaskPlanTemplate';
import caTypeRelCategoryCode from './caTypeRelations/caTypeRelCategoryCode/caTypeRelCategoryCode';
import caTypeRelReportType from './caTypeRelations/caTypeRelReportType/caTypeRelReportType';
import caTypeComments from './caTypeComments/caTypeComments';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';
import notificationTemplateFindForm from '../../../../common/notificationTemplateFindForm/notificationTemplateFindForm';

let caType = angular.module('app.caType', [
    'ui.router',
    'ui.bootstrap',
    caTypeList.name,
    activation.name,
    integration.name,
    codeUsage.name,
    caPopUp.name,
    escalation.name,
    validation.name,
    voidRevisionReassignment.name,
    uiConfig.name,
    caTypeRelations.name,
    caTypeRelApprovalGroup.name,
    caTypeRelCauseCode.name,
    caTypeRelCorrectiveAction.name,
    caTypeRelDefectLocation.name,
    caTypeRelFactoryCode.name,
    caTypeRelProcessCode.name,
    caTypeRelStandardText.name,
    caTypeRelTaskPlanTemplate.name,
    caTypeRelCategoryCode.name,
    caTypeComments.name,
    messageDialogBox.name,
    notificationTemplateFindForm.name,
    caTypeRelReportType.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype', {
                "abstract": true,
                "url":      '/catype',
                "template": '<catype></catype>'
            });
    })
    .directive('catype', caTypeComponent)
    .factory('caTypeDomain', caTypeDomain.factory)
    .factory('caTypeService', caTypeService.factory);

export default caType;
