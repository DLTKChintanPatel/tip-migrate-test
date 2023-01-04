// LINT_TAG 68E2D4D6F6095A12D378247A0DB8D4960691EEADFF975551022C22538F95162B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import riResultService from '../../../../receivingInspection/receivingInspectionResult/traceableResult/traceableResult.svc';
import controller from '../../../../receivingInspection/receivingInspectionResult/traceableResult/traceableResult.controller';
import template from '../../../../receivingInspection/receivingInspectionResult/traceableResult/traceableResult.html-modified.js';

let riSetupUiConfigTraceableResultComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let risetupuiconfigtraceableresult = angular.module('risetupuiconfigtraceableresult', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.uiconfiguration.traceableresult', {
                "url":      '/traceableresult',
                "template": '<risetupuiconfigtraceableresult></risetupuiconfigtraceableresult>'
            });
    })
    .directive('risetupuiconfigtraceableresult', riSetupUiConfigTraceableResultComponent)
    .factory('riResultService', riResultService.factory);
export default risetupuiconfigtraceableresult;
