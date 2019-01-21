// LINT_TAG 33F3E6E54D973EF65129DFA1F2EE7BBF23C86077F221F8BD213AA0AC43712D07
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