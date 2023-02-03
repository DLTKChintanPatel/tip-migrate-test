
// LINT_TAG E603BAAAA160F6E02EC6A59D609702721BAEA5C71BE939FE3D3131FE38A459BE
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import grid from '../../../../grid/grid';
import operationCodeListComponent from '../../../../codeMaintenance/operationCodeOld/operationCodeList/operationCodeList.component';
import operationCodeListService from '../../../../codeMaintenance/operationCodeOld/operationCodeList/operationCodeList.svc';

let mdManufacturingPlanOperationCodeList = angular.module('mdManufacturingPlanOperationCodeList', [
    'ui.router',
    'ui.bootstrap',
    grid.name
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist', {
            "url":      '/mdmanufacturingplanoperationcodelist',
            "template": '<mdmanufacturingplanoperationcodelist></mdmanufacturingplanoperationcodelist>',
            "params":   {
                "accessType": null
            }
        });
    })
    .directive('mdmanufacturingplanoperationcodelist', operationCodeListComponent)
    .factory('operationCodeListService', operationCodeListService.factory);

export default mdManufacturingPlanOperationCodeList;

