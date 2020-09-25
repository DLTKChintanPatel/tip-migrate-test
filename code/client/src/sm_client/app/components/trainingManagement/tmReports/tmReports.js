// LINT_TAG D2F61B812CD21F62873BAD66A652EFAEB29D48FF7E5C22D3F56CF9BB13A8C09C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import tmReportsService from './tmReports.svc';
import tmReportsComponent from './tmReports.component';
import tmReportsDomain from './tmReports.domain';
import skillsExpiration from './skillsExpiration/skillsExpiration';
import tmSkillLevelByPersonnel from './skillLevelByPersonnel/tmSkillLevelByPersonnel';

let tmReports = angular.module('app.trainingmanagement.tmreports', [
    'ui.router',
    'ui.bootstrap',
    skillsExpiration.name,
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
