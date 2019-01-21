// LINT_TAG 67CE66EE2D9899425228D226C36F17C01A71A5698DE9D97162B7C852B3BB85C6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chProcessReportTypeIntroductionComponent from './chProcessReportTypeIntroduction.component';
import chProcessReportTypeIntroductionService from './chProcessReportTypeIntroduction.svc';

let chProcessReportTypeIntroduction = angular.module('chProcessReportTypeIntroduction', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chprocessreporttype.chprocessreporttypeintroduction', {
                url: '/chprocessreporttypeintroduction',
                template: '<chprocessreporttypeintroduction></chprocessreporttypeintroduction>'
            });
    })
    .directive('chprocessreporttypeintroduction', chProcessReportTypeIntroductionComponent)
    .factory('chProcessReportTypeIntroductionService', chProcessReportTypeIntroductionService.factory);

export default chProcessReportTypeIntroduction;