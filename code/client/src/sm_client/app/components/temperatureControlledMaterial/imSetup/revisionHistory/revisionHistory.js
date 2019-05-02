// LINT_TAG 73C05B9F81B88B021FC5A376D63FAAB14BD96A50FD46E13123DB39A8A37DD252
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import revisionHistoryComponent from './revisionHistory.component';

let RevisionHistory = angular.module('imsetupRevisionHistory', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.imsetup.revisionhistory', {
                url: '/revisionhistory',
                template: '<imsetuprevisionhistory></imsetuprevisionhistory>'
            });
    })
.directive('imsetuprevisionhistory', revisionHistoryComponent);

export default RevisionHistory;