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

import mdManufacturingPlanOperationCodeComponent from './mdManufacturingPlanOperationCode.component';
import MdManufacturingPlanOperationCodeService from './mdManufacturingPlanOperationCode.svc';
import mdManufacturingPlanOperationCodeList from './mdManufacturingPlanOperationCodeList/mdManufacturingPlanOperationCodeList';

let mdManufacturingPlanOperationCode = angular.module('mdManufacturingPlanOperationCode', [
    'ui.router',
    'ui.bootstrap',
    mdManufacturingPlanOperationCodeList.name
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode', {
        abstract: true,
        url: '/mdmanufacturingplanoperationcode',
        template: '<mdmanufacturingplanoperationcode></mdmanufacturingplanoperationcode>'
    });
})
.directive('mdmanufacturingplanoperationcode', mdManufacturingPlanOperationCodeComponent)
.factory('mdManufacturingPlanOperationCodeService', MdManufacturingPlanOperationCodeService.factory)

export default mdManufacturingPlanOperationCode;