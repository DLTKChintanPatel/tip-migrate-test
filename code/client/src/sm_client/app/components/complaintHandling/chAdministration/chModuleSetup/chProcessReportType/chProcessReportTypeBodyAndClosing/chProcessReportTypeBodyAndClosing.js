// LINT_TAG 5E05B14CFDB204B1272EB047DD9D3BAFB75147A470B52B54A9C530ACD379F4A4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chProcessReportTypeBodyAndClosingComponent from './chProcessReportTypeBodyAndClosing.component';
import chProcessReportTypeBodyAndClosingService from './chProcessReportTypeBodyAndClosing.svc';

let chProcessReportTypeBodyAndClosing = angular.module('chProcessReportTypeBodyAndClosing', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chprocessreporttype.chprocessreporttypebodyandclosing', {
                url: '/chprocessreporttypebodyandclosing',
                template: '<chprocessreporttypebodyandclosing></chprocessreporttypebodyandclosing>'
            });
    })
    .directive('chprocessreporttypebodyandclosing', chProcessReportTypeBodyAndClosingComponent)
    .factory('chProcessReportTypeBodyAndClosingService', chProcessReportTypeBodyAndClosingService.factory);

export default chProcessReportTypeBodyAndClosing;