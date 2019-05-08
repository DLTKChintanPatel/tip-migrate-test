// LINT_TAG B06A675229074D2D78BC40937ABA4E3E389C4FD1A6D663902B3E99B213446991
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
            "template": '<mdmanufacturingplanoperationcodelist></mdmanufacturingplanoperationcodelist>',
            "params":   {
                "accessType": null
            }
        });
    })
    .directive('mdmanufacturingplanoperationcodelist', operationCodeListComponent)
    .factory('operationCodeListService', operationCodeListService.factory);

export default mdManufacturingPlanOperationCodeList;

