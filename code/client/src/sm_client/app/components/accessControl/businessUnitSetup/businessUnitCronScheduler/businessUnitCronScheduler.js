// LINT_TAG DAE28E6CBDFA6CBFA9F14BE6BB79FCAB8704578DC8796D4E0C754D51C0C75D2E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitCronSchedulerComponent from './businessUnitCronScheduler.component';
import businessUnitCronSchedulerService from './businessUnitCronScheduler.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import businessUnitPoDetail from './businessUnitPoDetail/businessUnitPoDetail';
import businessUnitRiRoutings from './businessUnitRiRoutings/businessUnitRiRoutings';
import businessUnitSrMonthlyResult from './businessUnitSrMonthlyResult/businessUnitSrMonthlyResult';
import businessUnitDpmResults from './businessUnitDpmResults/businessUnitDpmResults';
import businessUnitAutoSampling from './businessUnitAutoSampling/businessUnitAutoSampling';

let businessUnitCronScheduler = angular.module('businessUnitCronScheduler', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable', 'loginidfindform', 'skilllevelfindform',
    businessUnitSrMonthlyResult.name,
    businessUnitRiRoutings.name,
    businessUnitDpmResults.name,
    businessUnitPoDetail.name,
    businessUnitAutoSampling.name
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
