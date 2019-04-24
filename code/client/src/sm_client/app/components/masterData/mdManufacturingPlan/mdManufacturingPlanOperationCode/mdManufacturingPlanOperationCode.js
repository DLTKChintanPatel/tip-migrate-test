'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import mdManufacturingPlanOperationCodeList from './mdManufacturingPlanOperationCodeList/mdManufacturingPlanOperationCodeList';
import mdManufacturingPlanOperationCodeQuery from './mdManufacturingPlanOperationCodeQuery/mdManufacturingPlanOperationCodeQuery';
import mdManufacturingPlanOperationCodeDataCapture from './mdManufacturingPlanOperationCodeDataCapture/mdManufacturingPlanOperationCodeDataCapture';
import mdManufacturingPlanOperationCodeDefectCodeRelation from './mdManufacturingPlanOperationCodeDefectCodeRelation/mdManufacturingPlanOperationCodeDefectCodeRelation';
import mdManufacturingPlanOperationCodeDetails from './mdManufacturingPlanOperationCodeDetails/mdManufaturingPlanOperationCodeDetails';
import mdManufacturingPlanOperationCodeSkillLevelRelation from './mdManufacturingPlanOperationCodeSkillLevelRelation/mdManufacturingPlanOperationCodeSkillLevelRelation'
import operationCodeComponent from './../../../codeMaintenance/operationCode/operationCode.component';

let mdManufacturingPlanOperationCode = angular.module('mdManufacturingPlanOperationCode', [
    'ui.router',
    'ui.bootstrap',
    mdManufacturingPlanOperationCodeList.name,
    mdManufacturingPlanOperationCodeDataCapture.name,
    mdManufacturingPlanOperationCodeDefectCodeRelation.name,
    mdManufacturingPlanOperationCodeDetails.name,
    mdManufacturingPlanOperationCodeQuery.name,
    mdManufacturingPlanOperationCodeSkillLevelRelation.name
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode', {
        abstract: true,
        url: '/mdmanufacturingplanoperationcode',
        template: '<mdmanufacturingplanoperationcode></mdmanufacturingplanoperationcode>'
    });
})
.directive('mdmanufacturingplanoperationcode', operationCodeComponent);

export default mdManufacturingPlanOperationCode;