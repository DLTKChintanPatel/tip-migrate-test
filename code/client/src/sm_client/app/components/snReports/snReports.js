// LINT_TAG 2CAFDF4980395618121559E7D2187EDED94C49AB25BD8CF8D8DEC74A92F6519
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import snReportsComponent from './snReports.component.js';
import snReportsDomain from './snReports.domain.js';
import snReportsService from './snReports.svc';
import mtbfReporting from './mtbfReporting/mtbfReporting';

let snReports = angular.module('snreports', [
    'ui.router',
    'ui.bootstrap',
    mtbfReporting.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.snreports', {
        "abstract": true,
        "url":      '/snreports',
        "template": '<snreports></snreports>'
    });
})
    .directive('snreports', snReportsComponent)
    .factory('snReportsDomain', snReportsDomain.factory)
    .factory('snReportsService', snReportsService.factory);

export default snReports;
