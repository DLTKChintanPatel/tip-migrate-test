// LINT_TAG 2A71741DA9D6B17CF3D4F86ADA65EC127692915B6976E83E0BF61F24886E9140
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskProcessReportTypeIntroductionComponent from './rskProcessReportTypeIntroduction.component';
import rskProcessReportTypeIntroductionService from './rskProcessReportTypeIntroduction.svc';

let rskProcessReportTypeIntroduction = angular.module('rskProcessReportTypeIntroduction', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rskprocessreporttype.rskprocessreporttypeintroduction', {
                "url":      '/rskprocessreporttypeintroduction',
                "template": '<rskprocessreporttypeintroduction></rskprocessreporttypeintroduction>'
            });
    })
    .directive('rskprocessreporttypeintroduction', rskProcessReportTypeIntroductionComponent)
    .factory('rskProcessReportTypeIntroductionService', rskProcessReportTypeIntroductionService.factory);

export default rskProcessReportTypeIntroduction;