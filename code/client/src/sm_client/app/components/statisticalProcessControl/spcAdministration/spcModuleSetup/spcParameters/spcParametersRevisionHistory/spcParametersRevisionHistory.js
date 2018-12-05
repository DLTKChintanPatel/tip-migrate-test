// LINT_TAG 2901AB83C4DC8846542F6DCFD60FE3B48031EBFE166BE3C69D5D9F16F74EA138
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcParametersRevisionHistoryComponent from './spcParametersRevisionHistory.component';
import spcParametersRevisionHistoryService from './spcParametersRevisionHistory.svc';

let spcParametersRevisionHistory = angular.module('spcParametersRevisionHistory', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcparameters.spcparametersrevisionhistory', {
                url: '/spcparametersrevisionhistory',
                template: '<spcparametersrevisionhistory></spcparametersrevisionhistory>'
            });
    })
.directive('spcparametersrevisionhistory', spcParametersRevisionHistoryComponent)
.factory('spcParametersRevisionHistoryService', spcParametersRevisionHistoryService.factory);

export default spcParametersRevisionHistory;
