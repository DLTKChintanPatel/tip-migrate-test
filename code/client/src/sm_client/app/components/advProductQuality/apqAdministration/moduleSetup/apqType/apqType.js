// LINT_TAG B79F0260BFEFD00506BDB34744E8C8CEB9DA907A178DCAAD8547AFFA4A09899A
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqTypeService from './apqType.svc';
import apqTypeDomain from './apqType.domain';
import apqTypeComponent from './apqType.component';
import apqTypeList from './apqTypeList/apqTypeList';
import apqTypeActivation from './apqTypeActivation/apqTypeActivation';
import apqTypeComments from './apqTypeComments/apqTypeComments';
import apqTypeVoidRevisionReassignment from './apqTypeVoidRevisionReassignment/apqTypeVoidRevisionReassignment';
import apqTypeRelations from './apqTypeRelations/apqTypeRelations';
import apqTypeRelApprovalGroup from './apqTypeRelations/apqTypeRelApprovalGroup/apqTypeRelApprovalGroup';
import apqTypeRelProcessReport from './apqTypeRelations/apqTypeRelProcessReport/apqTypeRelProcessReport';
import apqTypeRelTaskPlanTemplate from './apqTypeRelations/apqTypeRelTaskPlanTemplate/apqTypeRelTaskPlanTemplate';
import apqTypeNotifications from './apqTypeNotifications/apqTypeNotifications';
import apqNotification from './apqTypeNotifications/apqNotification/apqNotification';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';
import apqTypeUiConfig from './uiConfig/uiConfig';

let apqType = angular.module('app.apqType', [
    'ui.router',
    'ui.bootstrap',
    apqTypeList.name,
    apqTypeActivation.name,
    apqTypeComments.name,
    apqTypeVoidRevisionReassignment.name,
    apqTypeRelations.name,
    apqTypeRelApprovalGroup.name,
    apqTypeRelTaskPlanTemplate.name,
    apqTypeRelProcessReport.name,
    apqTypeNotifications.name,
    apqNotification.name,
    messageDialogBox.name,
    apqTypeUiConfig.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype', {
                "abstract": true,
                "url":      '/apqtype',
                "template": '<apqtype></apqtype>'
            });
    })
    .directive('apqtype', apqTypeComponent)
    .factory('apqTypeDomain', apqTypeDomain.factory)
    .factory('apqTypeService', apqTypeService.factory);

export default apqType;
