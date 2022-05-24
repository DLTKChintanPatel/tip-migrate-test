// LINT_TAG 3A93BADDF54D472CB93F251C055AA893FEA7D62E637A13BB8108744CD2C247F3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
import rskTypeRelPotentialAreasOfImpact from './rskTypeRelations/rskTypeRelPotentialAreasOfImpact/rskTypeRelPotentialAreasOfImpact';
import rskTypeRelProcessReport from './rskTypeRelations/rskTypeRelProcessReport/rskTypeRelProcessReport';
import rskTypeRelCaType from './rskTypeRelations/rskTypeRelCaType/rskTypeRelCaType';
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
    rskTypeRelPotentialAreasOfImpact.name,
    rskTypeRelProcessReport.name,
    rskTypeRelCaType.name,
    rskTypeComments.name,
    messageDialogBox.name,
    notificationTemplateFindForm.name,
    rskTypeRelCaType.name,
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
