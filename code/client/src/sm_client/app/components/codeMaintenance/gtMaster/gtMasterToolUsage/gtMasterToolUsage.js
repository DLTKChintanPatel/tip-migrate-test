// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterToolUsageComponent from './gtMasterToolUsage.component';
import gtMasterToolUsageService from './gtMasterToolUsage.svc';

let gtMasterToolUsage = angular.module('app.gtMasterToolUsage', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmastertoolusage', {
                url: '/gtmastertoolusage',
                template: '<gtmastertoolusage></gtmastertoolusage>'
            });
    })
.directive('gtmastertoolusage', gtMasterToolUsageComponent)
.factory('gtMasterToolUsageService', gtMasterToolUsageService.factory);

export default gtMasterToolUsage;