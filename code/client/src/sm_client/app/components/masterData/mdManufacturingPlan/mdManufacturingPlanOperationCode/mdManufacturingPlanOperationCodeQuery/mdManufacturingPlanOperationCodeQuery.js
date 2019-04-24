// LINT_TAG 5142AE0012829BCF6D844BD7603790A961D4821D79DF50BEE1CFAAB2762EE6E4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import operationCodeQueryComponent from '../../../../codeMaintenance/operationCode/operationCodeQuery/operationCodeQuery.component';
import routeCodeFindForm from '../../../../common/routeCodeFindForm/routeCodeFindForm';

let mdManufacturingPlanOperationCodeQuery = angular.module('mdManufacturingPlanOperationCodeQuery', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable',
    routeCodeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery', {
                url: '/mdmanufacturingplanoperationcodequery',
                template: '<mdmanufacturingplanoperationcodequery></mdmanufacturingplanoperationcodequery>',
                params: {
                    accessType : null,
                    operationCode : null,
                }
            });
    })
.directive('mdmanufacturingplanoperationcodequery', operationCodeQueryComponent);

export default mdManufacturingPlanOperationCodeQuery;