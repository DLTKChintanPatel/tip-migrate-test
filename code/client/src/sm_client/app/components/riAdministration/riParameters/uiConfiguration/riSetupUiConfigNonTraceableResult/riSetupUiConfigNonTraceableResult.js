// LINT_TAG 68E2D4D6F6095A12D378247A0DB8D4960691EEADFF975551022C22538F95162B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import riResultService from '../../../../receivingInspection/receivingInspectionResult/nonTraceableResult/nonTraceableResult.svc';
import controller from '../../../../receivingInspection/receivingInspectionResult/nonTraceableResult/nonTraceableResult.controller';
import template from '../../../../receivingInspection/receivingInspectionResult/nonTraceableResult/nonTraceableResult.html-modified.js';

let riSetupUiConfigNonTraceableResultComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let risetupuiconfignontraceableresult = angular.module('risetupuiconfignontraceableresult', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.uiconfiguration.nontraceableresult', {
                "url":      '/nontraceableresult',
                "template": '<risetupuiconfignontraceableresult></risetupuiconfignontraceableresult>'
            });
    })
    .directive('risetupuiconfignontraceableresult', riSetupUiConfigNonTraceableResultComponent)
    .factory('riResultService', riResultService.factory);
export default risetupuiconfignontraceableresult;
