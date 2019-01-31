// LINT_TAG 9ECBAA0CE15F04EA4288816703182C7B4D3CBC39F75B243AF20374CA4834673F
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