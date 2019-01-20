// LINT_TAG EFBA95DAB92A486E4E03A3BF66D71A1F02D1ABA48359D069A4A3903734B4899C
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