// LINT_TAG BEA66CCE0A4E4BBD708241979029FFAA3E1B8FA9592F1DB361A8A7CB81BC56B2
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