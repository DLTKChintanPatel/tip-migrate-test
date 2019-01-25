// LINT_TAG 4DB7676779B47575B78A990D9FF0A77DB08E4B43E7BF578AC994F9E0375DCA4C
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