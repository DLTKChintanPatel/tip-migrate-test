// LINT_TAG F9846CCA756220FFB1306AD5732683BE4CD137AF001B929BB337EB6A48C484C4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caProcessReportTypeBodyAndClosingComponent from './caProcessReportTypeBodyAndClosing.component';
import caProcessReportTypeBodyAndClosingService from './caProcessReportTypeBodyAndClosing.svc';

let caProcessReportTypeBodyAndClosing = angular.module('caProcessReportTypeBodyAndClosing', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.caprocessreporttype.caprocessreporttypebodyandclosing', {
                url: '/caprocessreporttypebodyandclosing',
                template: '<caprocessreporttypebodyandclosing></caprocessreporttypebodyandclosing>'
            });
    })
    .directive('caprocessreporttypebodyandclosing', caProcessReportTypeBodyAndClosingComponent)
    .factory('caProcessReportTypeBodyAndClosingService', caProcessReportTypeBodyAndClosingService.factory);

export default caProcessReportTypeBodyAndClosing;