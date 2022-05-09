// LINT_TAG 11889D7CDD8BC742B258CCC6D0416B83C902EC661DC1525F17428EE2F1D837C1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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