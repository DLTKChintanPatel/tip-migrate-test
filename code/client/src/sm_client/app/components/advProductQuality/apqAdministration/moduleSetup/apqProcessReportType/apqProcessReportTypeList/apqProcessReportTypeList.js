// LINT_TAG 1E6434CF0B044023FEDAA84D072450AE3C05805243C0ED66829DBA3812ECA6D3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import apqProcessReportTypeListComponent from './apqProcessReportTypeList.component';
import apqProcessReportTypeListService from './apqProcessReportTypeList.svc';

let apqProcessReportTypeList = angular.module('apqProcessReportTypeList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.apqprocessreporttype.apqprocessreporttypelist', {
                url: '/apqprocessreporttypelist',
                template: '<apqprocessreporttypelist></apqprocessreporttypelist>'
            });
    })
    .directive('apqprocessreporttypelist', apqProcessReportTypeListComponent)
    .factory('apqProcessReportTypeListService', apqProcessReportTypeListService.factory);

export default apqProcessReportTypeList;