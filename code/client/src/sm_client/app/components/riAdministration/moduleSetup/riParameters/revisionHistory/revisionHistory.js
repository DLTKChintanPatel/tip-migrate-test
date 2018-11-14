// LINT_TAG B946A57AAACF46958F6668CB67C459F4D85AF68609C65CC55FCCD8C7C3FC27CC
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