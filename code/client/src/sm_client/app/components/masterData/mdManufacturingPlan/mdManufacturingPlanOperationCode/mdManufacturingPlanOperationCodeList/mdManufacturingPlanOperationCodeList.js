'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import grid from '../../../../grid/grid';
import operationCodeListComponent from '../../../../codeMaintenance/operationCode/operationCodeList/operationCodeList.component';

let mdManufacturingPlanOperationCodeList = angular.module('mdManufacturingPlanOperationCodeList',[
    'ui.router', 
    'ui.bootstrap',
    grid.name
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist', {
        url: '/mdmanufacturingplanoperationcodelist',
        template: '<mdmanufacturingplanoperationcodelist></mdmanufacturingplanoperationcodelist>'
    });
})
.directive('mdmanufacturingplanoperationcodelist', operationCodeListComponent);

export default mdManufacturingPlanOperationCodeList;


