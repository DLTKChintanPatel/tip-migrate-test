// LINT_TAG B6D34FD8534802DE63DB9F9B978293474E592A38E5BB1D92C2174A874F8FBC7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmProcessReportTypeBodyAndClosingComponent from './cmProcessReportTypeBodyAndClosing.component';
import cmProcessReportTypeBodyAndClosingService from './cmProcessReportTypeBodyAndClosing.svc';

let cmProcessReportTypeBodyAndClosing = angular.module('cmProcessReportTypeBodyAndClosing', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmprocessreporttype.cmprocessreporttypebodyandclosing', {
                url: '/cmprocessreporttypebodyandclosing',
                template: '<cmprocessreporttypebodyandclosing></cmprocessreporttypebodyandclosing>'
            });
    })
    .directive('cmprocessreporttypebodyandclosing', cmProcessReportTypeBodyAndClosingComponent)
    .factory('cmProcessReportTypeBodyAndClosingService', cmProcessReportTypeBodyAndClosingService.factory);

export default cmProcessReportTypeBodyAndClosing;