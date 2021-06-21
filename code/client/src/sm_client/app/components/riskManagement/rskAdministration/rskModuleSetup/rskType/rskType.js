// LINT_TAG 4A174AD8B25673F3D7400ACA889DCB7C490971F7CCC92A3159DD12E8D0DC2293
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
import rskTypeRelPotenialAreasOfImpact from './rskTypeRelations/rskTypeRelPotenialAreasOfImpact/rskTypeRelPotenialAreasOfImpact';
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
    rskTypeRelPotenialAreasOfImpact.name,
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
