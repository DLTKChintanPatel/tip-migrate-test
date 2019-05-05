// LINT_TAG 79309CFFFE5E83DED2A843AF997931EB7D078C1AD4728DCEE12BE61D910A440D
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
import operationCodeListService from '../../../../codeMaintenance/operationCode/operationCodeList/operationCodeList.svc';

let mdManufacturingPlanOperationCodeList = angular.module('mdManufacturingPlanOperationCodeList', [
    'ui.router',
    'ui.bootstrap',
    grid.name
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist', {
            "url":      '/mdmanufacturingplanoperationcodelist',
            "template": '<mdmanufacturingplanoperationcodelist></mdmanufacturingplanoperationcodelist>'
        });
    })
    .directive('mdmanufacturingplanoperationcodelist', operationCodeListComponent)
    .factory('operationCodeListService', operationCodeListService.factory);

export default mdManufacturingPlanOperationCodeList;

