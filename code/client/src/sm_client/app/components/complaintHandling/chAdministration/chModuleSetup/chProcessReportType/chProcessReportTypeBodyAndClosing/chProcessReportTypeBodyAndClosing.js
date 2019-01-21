// LINT_TAG BD807B8DB96D725DF3D436D8AC7A28A55A37E3D05011DBE1558182CE7223C396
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