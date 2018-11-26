// LINT_TAG 11728F1F92BA65FB4838C814295350E105666F7EAA138CF83D7EB72623BA7071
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