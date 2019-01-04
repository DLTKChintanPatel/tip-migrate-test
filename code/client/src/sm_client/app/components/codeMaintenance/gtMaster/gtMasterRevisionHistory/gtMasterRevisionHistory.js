// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterRevisionHistoryComponent from './gtMasterRevisionHistory.component';
import gtMasterRevisionHistoryService from './gtMasterRevisionHistory.svc';

let gtMasterRevisionHistory = angular.module('app.gtMasterRevisionHistory', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterrevisionhistory', {
                url: '/gtmasterrevisionhistory',
                template: '<gtmasterrevisionhistory></gtmasterrevisionhistory>'
            });
    })
.directive('gtmasterrevisionhistory', gtMasterRevisionHistoryComponent)
.factory('gtMasterRevisionHistoryService', gtMasterRevisionHistoryService.factory);

export default gtMasterRevisionHistory;