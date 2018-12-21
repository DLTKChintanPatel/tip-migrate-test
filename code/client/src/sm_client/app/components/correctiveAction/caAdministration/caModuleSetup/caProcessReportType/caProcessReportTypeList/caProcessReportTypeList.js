// LINT_TAG 1E6434CF0B044023FEDAA84D072450AE3C05805243C0ED66829DBA3812ECA6D3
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