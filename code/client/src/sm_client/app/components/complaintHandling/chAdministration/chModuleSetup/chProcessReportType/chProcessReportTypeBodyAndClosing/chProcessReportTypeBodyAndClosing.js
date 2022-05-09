// LINT_TAG C295A63FB3EB6496B9AC4844F9BED6CC0BB1FF3A28048EF55FBC18D194F10133
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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