// LINT_TAG 1A6E503358458266779BB4EEA8CCCE71125531279E700C4B21FBF3BF2B5A41A8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterPreventiveMaintenanceComponent from './gtMasterPreventiveMaintenance.component';
import gtMasterPreventiveMaintenanceService from './gtMasterPreventiveMaintenance.svc';
import maintenanceDetailsModule from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails';

let gtMasterPreventiveMaintenance = angular.module('gtMasterPreventiveMaintenance', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    maintenanceDetailsModule.name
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