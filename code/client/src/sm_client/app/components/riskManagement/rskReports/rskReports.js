// LINT_TAG D9C89EE4333B20FB0640809B339BCBA686AF221E0281B51BE5336B05A9F97766
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import rskReportsComponent from './rskReports.component.js';
import rskReportsDomain from './rskReports.domain';
import rskReportsService from './rskReports.svc';
import rskTrackingReport from './rskTrackingReport/rskTrackingReport';

let rskReports = angular.module('rskreports', [
    'ui.router',
    'ui.bootstrap',
    rskTrackingReport.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.rskreports', {
        "abstract": true,
        "url":      '/rskreports',
        "template": '<rskreports></rskreports>'
    });
})
    .directive('rskreports', rskReportsComponent)
    .factory('rskReportsDomain', rskReportsDomain.factory)
    .factory('rskReportsService', rskReportsService.factory);

export default rskReports;
