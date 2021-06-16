// LINT_TAG BA45DD5647C056BE4FB9FFEDC0648B6F405C50B2F6D938C6586700B434D065E7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import rskProcessReportTypeListComponent from './rskProcessReportTypeList.component';
import rskProcessReportTypeListService from './rskProcessReportTypeList.svc';

let rskProcessReportTypeList = angular.module('rskProcessReportTypeList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rskprocessreporttype.rskprocessreporttypelist', {
                "url":      '/rskprocessreporttypelist',
                "template": '<rskprocessreporttypelist></rskprocessreporttypelist>'
            });
    })
    .directive('rskprocessreporttypelist', rskProcessReportTypeListComponent)
    .factory('rskProcessReportTypeListService', rskProcessReportTypeListService.factory);

export default rskProcessReportTypeList;