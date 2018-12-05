// LINT_TAG 6E0DF05A6A6CD6F5FBE32E7AFE210A3B70CDF3F030A9CDDDF30F905877F65F7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcParametersRevisionHistoryComponent from './spcParametersRevisionHistory.component';
import spcParametersRevisionHistoryService from './spcParametersRevisionHistory.svc';

let spcParametersRevisionHistory = angular.module('app.statisticalprocesscontrol.spcparameters.spcparametersrevisionhistory', [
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
