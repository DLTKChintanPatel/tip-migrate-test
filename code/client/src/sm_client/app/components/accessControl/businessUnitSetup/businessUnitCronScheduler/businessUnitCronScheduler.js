// LINT_TAG C5DFC45233A51150139A2431E25DEFF1E7DEF9758AF4CECA8ABC9995B18A9031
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
