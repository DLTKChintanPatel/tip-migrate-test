// LINT_TAG 32D7CFD051EEEA29D7B653E1B9CC490FA56CA5405F002EFD865377A37AE5A5B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeProcessReportTypeBodyAndClosingComponent from './fmeProcessReportTypeBodyAndClosing.component';
import fmeProcessReportTypeBodyAndClosingService from './fmeProcessReportTypeBodyAndClosing.svc';

let fmeProcessReportTypeBodyAndClosing = angular.module('fmeProcessReportTypeBodyAndClosing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fmeprocessreporttype.fmeprocessreporttypebodyandclosing', {
                "url":      '/fmeprocessreporttypebodyandclosing',
                "template": '<fmeprocessreporttypebodyandclosing></fmeprocessreporttypebodyandclosing>'
            });
    })
    .directive('fmeprocessreporttypebodyandclosing', fmeProcessReportTypeBodyAndClosingComponent)
    .factory('fmeProcessReportTypeBodyAndClosingService', fmeProcessReportTypeBodyAndClosingService.factory);

export default fmeProcessReportTypeBodyAndClosing;