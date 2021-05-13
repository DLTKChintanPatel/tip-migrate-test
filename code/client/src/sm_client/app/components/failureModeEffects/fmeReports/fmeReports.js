// LINT_TAG 6F66C51CF75874D96A4EAA0B39C10B37B464EBB6C80FB11CD7387FB39F92943C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import fmeReportsComponent from './fmeReports.component.js';
import fmeReportsDomain from './fmeReports.domain.js';
import fmeReportsService from './fmeReports.svc';
import fmeTrackingReport from './fmeTrackingReport/fmeTrackingReport';

let fmeReports = angular.module('fmereports', [
    'ui.router',
    'ui.bootstrap',
    fmeTrackingReport.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.fmereports', {
        "abstract": true,
        "url":      '/fmereports',
        "template": '<fmereports></fmereports>'
    });
})
    .directive('fmereports', fmeReportsComponent)
    .factory('fmeReportsDomain', fmeReportsDomain.factory)
    .factory('fmeReportsService', fmeReportsService.factory);

export default fmeReports;
