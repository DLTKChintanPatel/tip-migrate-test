// LINT_TAG 46C267CA27080D33291A2A408409A665FED892D1C3A49324EBB6676B09708CEB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import chProcessReportTypeListComponent from './chProcessReportTypeList.component';
import chProcessReportTypeListService from './chProcessReportTypeList.svc';

let chProcessReportTypeList = angular.module('chProcessReportTypeList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chprocessreporttype.chprocessreporttypelist', {
                url: '/chprocessreporttypelist',
                template: '<chprocessreporttypelist></chprocessreporttypelist>'
            });
    })
    .directive('chprocessreporttypelist', chProcessReportTypeListComponent)
    .factory('chProcessReportTypeListService', chProcessReportTypeListService.factory);

export default chProcessReportTypeList;