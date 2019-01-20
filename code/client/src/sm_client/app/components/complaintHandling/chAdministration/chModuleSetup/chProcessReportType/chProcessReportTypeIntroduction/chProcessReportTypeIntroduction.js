// LINT_TAG 6F8349F948FE91B20E0B7289CC1F34539F1C18E771FD3E07F991653DA6C80825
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