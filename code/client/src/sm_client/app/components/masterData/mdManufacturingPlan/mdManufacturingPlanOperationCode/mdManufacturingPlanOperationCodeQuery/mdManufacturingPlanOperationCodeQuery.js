// LINT_TAG 5AD68375BC1D1ECA180EF7822415FCCDEC6EA0DB47F7AB6880669BDB1EA3C32A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import operationCodeQueryComponent from '../../../../codeMaintenance/operationCodeOld/operationCodeQuery/operationCodeQuery.component';
import operationCodeQueryService from '../../../../codeMaintenance/operationCodeOld/operationCodeQuery/operationCodeQuery.svc';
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
                    "planNumber":    null,
                    "planRevision":  null
                }
            });
    })
    .directive('mdmanufacturingplanoperationcodequery', operationCodeQueryComponent)
    .factory('operationCodeQueryService', operationCodeQueryService.factory);

export default mdManufacturingPlanOperationCodeQuery;