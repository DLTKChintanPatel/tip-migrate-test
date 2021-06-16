// LINT_TAG B6D34FD8534802DE63DB9F9B978293474E592A38E5BB1D92C2174A874F8FBC7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskProcessReportTypeBodyAndClosingComponent from './rskProcessReportTypeBodyAndClosing.component';
import rskProcessReportTypeBodyAndClosingService from './rskProcessReportTypeBodyAndClosing.svc';

let rskProcessReportTypeBodyAndClosing = angular.module('rskProcessReportTypeBodyAndClosing', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rskprocessreporttype.rskprocessreporttypebodyandclosing', {
                url: '/rskprocessreporttypebodyandclosing',
                template: '<rskprocessreporttypebodyandclosing></rskprocessreporttypebodyandclosing>'
            });
    })
    .directive('rskprocessreporttypebodyandclosing', rskProcessReportTypeBodyAndClosingComponent)
    .factory('rskProcessReportTypeBodyAndClosingService', rskProcessReportTypeBodyAndClosingService.factory);

export default rskProcessReportTypeBodyAndClosing;