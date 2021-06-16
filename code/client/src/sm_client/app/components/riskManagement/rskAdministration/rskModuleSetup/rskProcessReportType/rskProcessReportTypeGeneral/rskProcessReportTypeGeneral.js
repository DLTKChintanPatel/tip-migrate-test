// LINT_TAG 7CF0F8C62316D02AD49B2BE65444CF1FDB80F06C5FD4058582BC0AFA26E316AF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskProcessReportTypeGeneralComponent from './rskProcessReportTypeGeneral.component';
import rskProcessReportTypeGeneralService from './rskProcessReportTypeGeneral.svc';

let rskProcessReportTypeGeneral = angular.module('rskProcessReportTypeGeneral', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rskprocessreporttype.rskprocessreporttypegeneral', {
                "url":      '/rskprocessreporttypegeneral',
                "template": '<rskprocessreporttypegeneral></rskprocessreporttypegeneral>'
            });
    })
    .directive('rskprocessreporttypegeneral', rskProcessReportTypeGeneralComponent)
    .factory('rskProcessReportTypeGeneralService', rskProcessReportTypeGeneralService.factory);

export default rskProcessReportTypeGeneral;