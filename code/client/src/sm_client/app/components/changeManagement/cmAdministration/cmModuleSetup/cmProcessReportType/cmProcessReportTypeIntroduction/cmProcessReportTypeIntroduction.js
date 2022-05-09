// LINT_TAG 11889D7CDD8BC742B258CCC6D0416B83C902EC661DC1525F17428EE2F1D837C1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmProcessReportTypeIntroductionComponent from './cmProcessReportTypeIntroduction.component';
import cmProcessReportTypeIntroductionService from './cmProcessReportTypeIntroduction.svc';

let cmProcessReportTypeIntroduction = angular.module('cmProcessReportTypeIntroduction', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmprocessreporttype.cmprocessreporttypeintroduction', {
                url: '/cmprocessreporttypeintroduction',
                template: '<cmprocessreporttypeintroduction></cmprocessreporttypeintroduction>'
            });
    })
    .directive('cmprocessreporttypeintroduction', cmProcessReportTypeIntroductionComponent)
    .factory('cmProcessReportTypeIntroductionService', cmProcessReportTypeIntroductionService.factory);

export default cmProcessReportTypeIntroduction;