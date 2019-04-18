'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';

import mdManufacturingPlanOperationCodeListComponent from './mdManufacturingPlanOperationCodeList.component';
import mdManufacturingPlanOperationCodeListService from './mdManufacturingPlanOperationCodeList.svc';

let mdManufacturingPlanOperationCodeList = angular.module('mdManufacturingPlanOperationCodeList',[
    'ui.router', 
    'ui.bootstrap'
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist', {
        url: '/mdmanufacturingplanoperationcodelist',
        template: '<mdmanufacturingplanoperationcodelist></mdmanufacturingplanoperationcodelist>'
    });
})
.directive('mdmanufacturingplanoperationcodelist', mdManufacturingPlanOperationCodeListComponent)
.factory('mdManufacturingPlanOperationCodeListService', mdManufacturingPlanOperationCodeListService.factory)

export default mdManufacturingPlanOperationCodeList;


