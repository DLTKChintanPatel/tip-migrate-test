// LINT_TAG F13EB7E1E43286A6FA35D526095E97D3619BABD488DD0113AF71DC1C4FE461EC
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