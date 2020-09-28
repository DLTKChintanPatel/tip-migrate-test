// LINT_TAG D9C89EE4333B20FB0640809B339BCBA686AF221E0281B51BE5336B05A9F97766
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import apqReportsComponent from './apqReports.component.js';
import apqReportsDomain from './apqReports.domain';
import apqReportsService from './apqReports.svc';
import apqTrackingReport from './apqTrackingReport/apqTrackingReport';

let apqReports = angular.module('apqreports', [
    'ui.router',
    'ui.bootstrap',
    apqTrackingReport.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.apqreports', {
        "abstract": true,
        "url":      '/apqreports',
        "template": '<apqreports></apqreports>'
    });
})
    .directive('apqreports', apqReportsComponent)
    .factory('apqReportsDomain', apqReportsDomain.factory)
    .factory('apqReportsService', apqReportsService.factory);

export default apqReports;
