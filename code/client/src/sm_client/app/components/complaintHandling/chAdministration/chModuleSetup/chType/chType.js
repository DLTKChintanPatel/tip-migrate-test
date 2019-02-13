// LINT_TAG DA565E66D38E3DC9EA1B6659705F1EE40A442642CF5A29480E9E42E732DB72C1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chTypeComponent from './chType.component';
import chTypeService from './chType.svc';
import chTypeDomain from './chType.domain';
import chTypeList from './chTypeList/chTypeList';
import activation from './chActivation/chActivation'
import chIntegration from './chIntegration/chIntegration';
import chCodeUsage from './chCodeUsage/chCodeUsage';
import chGeneralCodeUsage from './chCodeUsage/chGeneralCodeUsage/chGeneralCodeUsage';
import chForceCodeusage from './chCodeUsage/chForceCodeUsage/chForceCodeUsage';
import chVoidRevisionReassignment from './chVoidRevisionReassignment/chVoidRevisionReassignment';
import chEscalation from './chEscalation/chEscalation';
import chDefaults from './chDefaults/chDefaults';
import chTypeComments from './chTypeComments/chTypeComments';
import chTypeRelations from './chTypeRelations/chTypeRelations';
import chTypeRelCaType from './chTypeRelations/chTypeRelCaType/chTypeRelCaType';
import chTypeRelCauseCode from './chTypeRelations/chTypeRelCauseCode/chTypeRelCauseCode';
import chTypeRelSourceCode from './chTypeRelations/chTypeRelSourceCode/chTypeRelSourceCode';
import chTypeRelProcessReportType from './chTypeRelations/chTypeRelProcessReportType/chTypeRelProcessReportType';
import chTypeRelProductGroup from './chTypeRelations/chTypeRelProductGroup/chTypeRelProductGroup';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let chType = angular.module('app.chType', [
        'ui.router',
        'ui.bootstrap',
        chTypeList.name,
        activation.name,
        chIntegration.name,
        chCodeUsage.name,
        chGeneralCodeUsage.name,
        chForceCodeusage.name,
        chVoidRevisionReassignment.name,
        chEscalation.name,
        chDefaults.name,
        chTypeComments.name,
        chTypeRelations.name,
        chTypeRelCaType.name,
        chTypeRelCauseCode.name,
        chTypeRelSourceCode.name,
        chTypeRelProcessReportType.name,
        chTypeRelProductGroup.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype', {
                abstract: true,
                url: '/chtype',
                template: '<chtype></chtype>'
            });
    })
    .directive('chtype', chTypeComponent)
    .factory('chTypeDomain', chTypeDomain.factory)
    .factory('chTypeService', chTypeService.factory)
    
export default chType;
