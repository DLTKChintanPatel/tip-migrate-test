// LINT_TAG F1E4818D2CBB160DE02911E99BDA011FAAA8B3758A3C9F92DCC755774474F13D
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