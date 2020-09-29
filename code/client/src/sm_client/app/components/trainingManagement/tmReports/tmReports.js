// LINT_TAG 6AE26D634428E7F4245F2D5FE4D543765474DADE0F3EB889D88960A4DB3A6BFF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import tmReportsService from './tmReports.svc';
import tmReportsComponent from './tmReports.component';
import tmReportsDomain from './tmReports.domain';
import tmSkillsExpiration from './skillsExpiration/tmSkillsExpiration';
import tmSkillLevelByPersonnel from './skillLevelByPersonnel/tmSkillLevelByPersonnel';

let tmReports = angular.module('app.trainingmanagement.tmreports', [
    'ui.router',
    'ui.bootstrap',
    tmSkillsExpiration.name,
    tmSkillLevelByPersonnel.name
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
