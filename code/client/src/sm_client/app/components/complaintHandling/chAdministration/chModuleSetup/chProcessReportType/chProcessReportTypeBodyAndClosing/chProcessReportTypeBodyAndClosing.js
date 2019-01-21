// LINT_TAG 94A0DCA366A671F44CB60DEC45D824FDC4FDAD4320A29F728DD53B016F2FA598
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