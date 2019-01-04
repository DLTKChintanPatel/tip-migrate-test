// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterPreventiveMaintenanceComponent from './gtMasterPreventiveMaintenance.component';
import gtMasterPreventiveMaintenanceService from './gtMasterPreventiveMaintenance.svc';

let gtMasterPreventiveMaintenance = angular.module('gtMasterPreventiveMaintenance', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterpreventivemaintenance', {
                url: '/gtmasterpreventivemaintenance',
                template: '<gtmasterpreventivemaintenance></gtmasterpreventivemaintenance>'
            });
    })
.directive('gtmasterpreventivemaintenance', gtMasterPreventiveMaintenanceComponent)
.factory('gtMasterPreventiveMaintenanceService', gtMasterPreventiveMaintenanceService.factory);

export default gtMasterPreventiveMaintenance;