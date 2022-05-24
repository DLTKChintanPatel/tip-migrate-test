// LINT_TAG D40038D3CCBFECF99576EEBE6934348E65491804CE60101379EF2CB9D680A737
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeProcessReportTypeIntroductionComponent from './fmeProcessReportTypeIntroduction.component';
import fmeProcessReportTypeIntroductionService from './fmeProcessReportTypeIntroduction.svc';

let fmeProcessReportTypeIntroduction = angular.module('fmeProcessReportTypeIntroduction', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fmeprocessreporttype.fmeprocessreporttypeintroduction', {
                "url":      '/fmeprocessreporttypeintroduction',
                "template": '<fmeprocessreporttypeintroduction></fmeprocessreporttypeintroduction>'
            });
    })
    .directive('fmeprocessreporttypeintroduction', fmeProcessReportTypeIntroductionComponent)
    .factory('fmeProcessReportTypeIntroductionService', fmeProcessReportTypeIntroductionService.factory);

export default fmeProcessReportTypeIntroduction;