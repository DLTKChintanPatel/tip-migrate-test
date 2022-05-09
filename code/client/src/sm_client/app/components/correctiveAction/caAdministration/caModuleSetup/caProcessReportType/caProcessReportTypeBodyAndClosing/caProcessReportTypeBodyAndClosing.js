// LINT_TAG B6D34FD8534802DE63DB9F9B978293474E592A38E5BB1D92C2174A874F8FBC7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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