// LINT_TAG 1E6434CF0B044023FEDAA84D072450AE3C05805243C0ED66829DBA3812ECA6D3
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
                url: '/rskprocessreporttypelist',
                template: '<rskprocessreporttypelist></rskprocessreporttypelist>'
            });
    })
    .directive('rskprocessreporttypelist', rskProcessReportTypeListComponent)
    .factory('rskProcessReportTypeListService', rskProcessReportTypeListService.factory);

export default rskProcessReportTypeList;