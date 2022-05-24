// LINT_TAG 3F9CC86FEF4ADB30A13B2515C2AE6C2F37C43D0A4BEBF697D370EC6CE594B407
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskProcessReportTypeBodyAndClosingComponent from './rskProcessReportTypeBodyAndClosing.component';
import rskProcessReportTypeBodyAndClosingService from './rskProcessReportTypeBodyAndClosing.svc';

let rskProcessReportTypeBodyAndClosing = angular.module('rskProcessReportTypeBodyAndClosing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rskprocessreporttype.rskprocessreporttypebodyandclosing', {
                "url":      '/rskprocessreporttypebodyandclosing',
                "template": '<rskprocessreporttypebodyandclosing></rskprocessreporttypebodyandclosing>'
            });
    })
    .directive('rskprocessreporttypebodyandclosing', rskProcessReportTypeBodyAndClosingComponent)
    .factory('rskProcessReportTypeBodyAndClosingService', rskProcessReportTypeBodyAndClosingService.factory);

export default rskProcessReportTypeBodyAndClosing;