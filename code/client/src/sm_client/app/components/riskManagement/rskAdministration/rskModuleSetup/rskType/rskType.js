// LINT_TAG 9EE13D14FFE04785FD89B70F50C4A24EB6527D65A65FB9499ED86BCE8C67F91
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeService from './rskType.svc';
import rskTypeDomain from './rskType.domain';
import rskTypeComponent from './rskType.component';
import rskTypeList from './rskTypeList/rskTypeList';
import rskTypeActivation from './rskTypeActivation/rskTypeActivation';
import rskTypeIntegration from './rskTypeIntegration/rskTypeIntegration';
import uiConfig from './uiConfig/uiConfig';
import rskTypeVoidRevisionReassignment from './rskTypeVoidRevisionReassignment/rskTypeVoidRevisionReassignment';
import rskTypeRelations from './rskTypeRelations/rskTypeRelations';
import rskTypeRelApprovalGroup from './rskTypeRelations/rskTypeRelApprovalGroup/rskTypeRelApprovalGroup';
import rskTypeRelCauseCode from './rskTypeRelations/rskTypeRelCauseCode/rskTypeRelCauseCode';
import rskTypeRelDefectLocation from './rskTypeRelations/rskTypeRelDefectLocation/rskTypeRelDefectLocation';
import rskTypeRelFactoryCode from './rskTypeRelations/rskTypeRelFactoryCode/rskTypeRelFactoryCode';
import rskTypeRelProcessReport from './rskTypeRelations/rskTypeRelProcessReport/rskTypeRelProcessReport';
import rskTypeRelStandardText from './rskTypeRelations/rskTypeRelStandardText/rskTypeRelStandardText';
import rskTypeRelTaskPlanTemplate from './rskTypeRelations/rskTypeRelTaskPlanTemplate/rskTypeRelTaskPlanTemplate';
import rskTypeRelCategoryCode from './rskTypeRelations/rskTypeRelCategoryCode/rskTypeRelCategoryCode';
import rskTypeRelReportType from './rskTypeRelations/rskTypeRelReportType/rskTypeRelReportType';
import rskTypeComments from './rskTypeComments/rskTypeComments';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';
import notificationTemplateFindForm from '../../../../common/notificationTemplateFindForm/notificationTemplateFindForm';
import rskTypeNotifications from './rskTypeNotifications/rskTypeNotifications';

let rskType = angular.module('app.rskType', [
    'ui.router',
    'ui.bootstrap',
    rskTypeList.name,
    rskTypeActivation.name,
    rskTypeIntegration.name,
    rskTypeVoidRevisionReassignment.name,
    uiConfig.name,
    rskTypeRelations.name,
    rskTypeRelApprovalGroup.name,
    rskTypeRelCauseCode.name,
    rskTypeRelDefectLocation.name,
    rskTypeRelFactoryCode.name,
    rskTypeRelProcessReport.name,
    rskTypeRelStandardText.name,
    rskTypeRelTaskPlanTemplate.name,
    rskTypeRelCategoryCode.name,
    rskTypeComments.name,
    messageDialogBox.name,
    notificationTemplateFindForm.name,
    rskTypeRelReportType.name,
    rskTypeNotifications.name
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
