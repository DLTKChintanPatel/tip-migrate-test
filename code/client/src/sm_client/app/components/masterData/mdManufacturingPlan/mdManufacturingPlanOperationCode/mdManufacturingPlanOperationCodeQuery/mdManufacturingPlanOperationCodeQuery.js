// LINT_TAG B31E815A320F8A89ED03AE76F3AE7DA92592B949390A70C79904DE2EF5B210B0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import operationCodeQueryComponent from '../../../../codeMaintenance/operationCode/operationCodeQuery/operationCodeQuery.component';
import operationCodeQueryService from '../../../../codeMaintenance/operationCode/operationCodeQuery/operationCodeQuery.svc';
import routeCodeFindForm from '../../../../common/routeCodeFindForm/routeCodeFindForm';

let mdManufacturingPlanOperationCodeQuery = angular.module('mdManufacturingPlanOperationCodeQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable',
    routeCodeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery', {
                "url":      '/mdmanufacturingplanoperationcodequery',
                "template": '<mdmanufacturingplanoperationcodequery></mdmanufacturingplanoperationcodequery>',
                "params":   {
                    "accessType":    null,
                    "operationCode": null,
                }
            });
    })
    .directive('mdmanufacturingplanoperationcodequery', operationCodeQueryComponent)
    .factory('operationCodeQueryService', operationCodeQueryService.factory);

export default mdManufacturingPlanOperationCodeQuery;