// LINT_TAG 1E6434CF0B044023FEDAA84D072450AE3C05805243C0ED66829DBA3812ECA6D3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import cmProcessReportTypeListComponent from './cmProcessReportTypeList.component';
import cmProcessReportTypeListService from './cmProcessReportTypeList.svc';

let cmProcessReportTypeList = angular.module('cmProcessReportTypeList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmprocessreporttype.cmprocessreporttypelist', {
                url: '/cmprocessreporttypelist',
                template: '<cmprocessreporttypelist></cmprocessreporttypelist>'
            });
    })
    .directive('cmprocessreporttypelist', cmProcessReportTypeListComponent)
    .factory('cmProcessReportTypeListService', cmProcessReportTypeListService.factory);

export default cmProcessReportTypeList;