// LINT_TAG 48E597DD48D3737EFA15E0E9375CE86E9A499B0FB5CB198FFE8762A23F1FB449
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeProcessReportTypeListComponent from './fmeProcessReportTypeList.component';
import fmeProcessReportTypeListService from './fmeProcessReportTypeList.svc';

let fmeProcessReportTypeList = angular.module('fmeProcessReportTypeList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fmeprocessreporttype.fmeprocessreporttypelist', {
                "url":      '/fmeprocessreporttypelist',
                "template": '<fmeprocessreporttypelist></fmeprocessreporttypelist>'
            });
    })
    .directive('fmeprocessreporttypelist', fmeProcessReportTypeListComponent)
    .factory('fmeProcessReportTypeListService', fmeProcessReportTypeListService.factory);

export default fmeProcessReportTypeList;