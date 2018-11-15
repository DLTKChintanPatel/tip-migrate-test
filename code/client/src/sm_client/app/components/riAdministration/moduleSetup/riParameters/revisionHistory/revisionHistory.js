// LINT_TAG 13C4CB6539554D4FBA86636A278E67CD84B8253AF2A644D51648780605CDF5B3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import revisionHistoryComponent from './revisionHistory.component';
import revisionHistoryService from './revisionHistory.svc';

let revisionHistory = angular.module('riParametersRevisionHistory', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.revisionhistory', {
                url: '/revisionhistory',
                template: '<riparametersrevisionhistory></riparametersrevisionhistory>'
            });
    })
.directive('riparametersrevisionhistory', revisionHistoryComponent)
.factory('revisionHistoryService', revisionHistoryService.factory);

export default revisionHistory;