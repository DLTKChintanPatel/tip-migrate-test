// LINT_TAG B6D34FD8534802DE63DB9F9B978293474E592A38E5BB1D92C2174A874F8FBC7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import apqProcessReportTypeBodyAndClosingComponent from './apqProcessReportTypeBodyAndClosing.component';
import apqProcessReportTypeBodyAndClosingService from './apqProcessReportTypeBodyAndClosing.svc';

let apqProcessReportTypeBodyAndClosing = angular.module('apqProcessReportTypeBodyAndClosing', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.apqprocessreporttype.apqprocessreporttypebodyandclosing', {
                url: '/apqprocessreporttypebodyandclosing',
                template: '<apqprocessreporttypebodyandclosing></apqprocessreporttypebodyandclosing>'
            });
    })
    .directive('apqprocessreporttypebodyandclosing', apqProcessReportTypeBodyAndClosingComponent)
    .factory('apqProcessReportTypeBodyAndClosingService', apqProcessReportTypeBodyAndClosingService.factory);

export default apqProcessReportTypeBodyAndClosing;