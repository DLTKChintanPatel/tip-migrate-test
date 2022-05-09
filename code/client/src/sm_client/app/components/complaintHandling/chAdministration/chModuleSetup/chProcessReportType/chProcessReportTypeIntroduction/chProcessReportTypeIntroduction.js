// LINT_TAG 61B20E2E0A99B94E3FB11E378DD7CB033AE5032EB541D77460955FFBFD9B08C9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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