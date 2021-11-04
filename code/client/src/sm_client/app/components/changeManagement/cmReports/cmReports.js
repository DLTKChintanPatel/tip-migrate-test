// LINT_TAG 6320BD6C51089EB242F2CAEF2F570C3AD7EEC786DECB3B08651FA01DE642B637
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import cmReportsComponent from './cmReports.component.js';
import cmReportsDomain from './cmReports.domain';
import cmReportsService from './cmReports.svc';
import cmTrackingReport from './cmTrackingReport/cmTrackingReport';

let cmReports = angular.module('cmreports', [
    'ui.router',
    'ui.bootstrap',
    cmTrackingReport.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.cmreports', {
        "abstract": true,
        "url":      '/cmreports',
        "template": '<cmreports></cmreports>'
    });
})
    .directive('cmreports', cmReportsComponent)
    .factory('cmReportsDomain', cmReportsDomain.factory)
    .factory('cmReportsService', cmReportsService.factory);

export default cmReports;
