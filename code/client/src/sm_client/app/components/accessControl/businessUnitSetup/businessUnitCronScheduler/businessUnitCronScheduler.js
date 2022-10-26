// LINT_TAG 8C67C3B8F2C71D7F6E3F12DED6A085C8991B42CFE2A2ABD874519F0904AAA532
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitCronSchedulerComponent from './businessUnitCronScheduler.component';
import businessUnitCronSchedulerService from './businessUnitCronScheduler.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import 'angular-ui-sortable';
import businessUnitPoDetail from './businessUnitPoDetail/businessUnitPoDetail';
import businessUnitRiRoutings from './businessUnitRiRoutings/businessUnitRiRoutings';
import businessUnitSrMonthlyResult from './businessUnitSrMonthlyResult/businessUnitSrMonthlyResult';
import businessUnitDpmResults from './businessUnitDpmResults/businessUnitDpmResults';
import businessUnitAutoSampling from './businessUnitAutoSampling/businessUnitAutoSampling';
import businessUnitEmailIntegration from './businessUnitEmailIntegration/businessUnitEmailIntegration';
import businessUnitLetterDistribution from './businessUnitLetterDistribution/businessUnitLetterDistribution';
import businessUnitLaborDataSync from './businessUnitLaborDataSync/businessUnitLaborDataSync';

let businessUnitCronScheduler = angular.module('businessUnitCronScheduler', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable', 'loginidfindform', 'skilllevelfindform',
    businessUnitSrMonthlyResult.name,
    businessUnitRiRoutings.name,
    businessUnitDpmResults.name,
    businessUnitPoDetail.name,
    businessUnitAutoSampling.name,
    businessUnitEmailIntegration.name,
    businessUnitLetterDistribution.name,
    businessUnitLaborDataSync.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitcronscheduler', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult');
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler', {
                "url":      '/businessunitcronscheduler',
                "abstract": false,
                "template": '<businessunitcronscheduler></businessunitcronscheduler>'
            });
    })
    .directive('businessunitcronscheduler', businessUnitCronSchedulerComponent)
    .factory('businessUnitCronSchedulerService', businessUnitCronSchedulerService.factory);

export default businessUnitCronScheduler;
