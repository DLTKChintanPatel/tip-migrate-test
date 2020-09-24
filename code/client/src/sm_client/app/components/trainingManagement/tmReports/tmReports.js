// LINT_TAG 2C327875AEEA929BFBEE45CD9D4679979033E310FE36312108E3538F30970C08
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import tmReportsService from './tmReports.svc';
import tmReportsComponent from './tmReports.component';
import tmReportsDomain from './tmReports.domain';
import skillsExpiration from './skillsExpiration/skillsExpiration';

let tmReports = angular.module('app.trainingmanagement.tmreports', [
    'ui.router',
    'ui.bootstrap',
    skillsExpiration.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.trainingmanagement.tmreports', {
                "abstract": true,
                "url":      '/tmreports',
                "template": '<tmreports></tmreports>'
            });
    })
    .directive('tmreports', tmReportsComponent)
    .factory('tmreportsdomain', tmReportsDomain.factory)
    .factory('tmreportsservice', tmReportsService.factory);

export default tmReports;
