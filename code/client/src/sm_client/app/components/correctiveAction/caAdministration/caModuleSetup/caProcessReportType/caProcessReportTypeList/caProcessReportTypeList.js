// LINT_TAG D295BD44C3C993DFC1F00716A75BA86D207A8F48DA6112188543912375BA5D28
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import caProcessReportTypeListComponent from './caProcessReportTypeList.component';
import caProcessReportTypeListService from './caProcessReportTypeList.svc';

let caProcessReportTypeList = angular.module('caProcessReportTypeList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.caprocessreporttype.caprocessreporttypelist', {
                url: '/caprocessreporttypelist',
                template: '<caprocessreporttypelist></caprocessreporttypelist>'
            });
    })
    .directive('caprocessreporttypelist', caProcessReportTypeListComponent)
    .factory('caProcessReportTypeListService', caProcessReportTypeListService.factory);

export default caProcessReportTypeList;