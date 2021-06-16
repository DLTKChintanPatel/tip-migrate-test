// LINT_TAG 11889D7CDD8BC742B258CCC6D0416B83C902EC661DC1525F17428EE2F1D837C1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskProcessReportTypeIntroductionComponent from './rskProcessReportTypeIntroduction.component';
import rskProcessReportTypeIntroductionService from './rskProcessReportTypeIntroduction.svc';

let rskProcessReportTypeIntroduction = angular.module('rskProcessReportTypeIntroduction', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rskprocessreporttype.rskprocessreporttypeintroduction', {
                url: '/rskprocessreporttypeintroduction',
                template: '<rskprocessreporttypeintroduction></rskprocessreporttypeintroduction>'
            });
    })
    .directive('rskprocessreporttypeintroduction', rskProcessReportTypeIntroductionComponent)
    .factory('rskProcessReportTypeIntroductionService', rskProcessReportTypeIntroductionService.factory);

export default rskProcessReportTypeIntroduction;