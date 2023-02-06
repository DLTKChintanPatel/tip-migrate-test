// LINT_TAG C9A324F72739E46435DA950E9578D19F2456C8006BDBA6CADACEEA6D552EC5F
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import mdManufacturingPlanOperationCodeList from './mdManufacturingPlanOperationCodeList/mdManufacturingPlanOperationCodeList';
import mdManufacturingPlanOperationCodeQuery from './mdManufacturingPlanOperationCodeQuery/mdManufacturingPlanOperationCodeQuery';
import mdManufacturingPlanOperationCodeDataCapture from './mdManufacturingPlanOperationCodeDataCapture/mdManufacturingPlanOperationCodeDataCapture';
import mdManufacturingPlanOperationCodeDefectCodeRelation from './mdManufacturingPlanOperationCodeDefectCodeRelation/mdManufacturingPlanOperationCodeDefectCodeRelation';
import mdManufacturingPlanOperationCodeDetails from './mdManufacturingPlanOperationCodeDetails/mdManufaturingPlanOperationCodeDetails';
import mdManufacturingPlanOperationCodeSkillLevelRelation from './mdManufacturingPlanOperationCodeSkillLevelRelation/mdManufacturingPlanOperationCodeSkillLevelRelation';
import operationCodeComponent from './../../../codeMaintenance/operationCodeOld/operationCode.component';
import operationCodeDomain from './../../../codeMaintenance/operationCodeOld/operationCode.domain';
import operationCodeService from './../../../codeMaintenance/operationCodeOld/operationCode.svc';
import mdManufacturingPlanOperationCodeApprovals from './mdManufacturingPlanOperationCodeApprovals/mdManufacturingPlanOperationCodeApprovals';

let mdManufacturingPlanOperationCode = angular.module('mdManufacturingPlanOperationCode', [
    'ui.router',
    'ui.bootstrap',
    mdManufacturingPlanOperationCodeList.name,
    mdManufacturingPlanOperationCodeDataCapture.name,
    mdManufacturingPlanOperationCodeDefectCodeRelation.name,
    mdManufacturingPlanOperationCodeDetails.name,
    mdManufacturingPlanOperationCodeQuery.name,
    mdManufacturingPlanOperationCodeSkillLevelRelation.name,
    mdManufacturingPlanOperationCodeApprovals.name
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode', {
            "abstract": true,
            "url":      '/mdmanufacturingplanoperationcode',
            "template": '<mdmanufacturingplanoperationcode></mdmanufacturingplanoperationcode>'
        });
    })
    .directive('mdmanufacturingplanoperationcode', operationCodeComponent)
    .factory('operationcodeservice', operationCodeService.factory)
    .factory('opearationcodedomain', operationCodeDomain.factory);
export default mdManufacturingPlanOperationCode;