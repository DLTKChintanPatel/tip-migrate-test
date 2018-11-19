// LINT_TAG A203C845A88C82C4BE3E060200C3AA05BBDED9B6F3D63AF7F9886638BC13369
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caProcessReportTypeIntroductionComponent from './caProcessReportTypeIntroduction.component';
import caProcessReportTypeIntroductionService from './caProcessReportTypeIntroduction.svc';

let caProcessReportTypeIntroduction = angular.module('caProcessReportTypeIntroduction', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.caprocessreporttype.caprocessreporttypeintroduction', {
                url: '/caprocessreporttypeintroduction',
                template: '<caprocessreporttypeintroduction></caprocessreporttypeintroduction>'
            });
    })
    .directive('caprocessreporttypeintroduction', caProcessReportTypeIntroductionComponent)
    .factory('caProcessReportTypeIntroductionService', caProcessReportTypeIntroductionService.factory);

export default caProcessReportTypeIntroduction;