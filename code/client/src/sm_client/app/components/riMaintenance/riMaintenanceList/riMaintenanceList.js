// LINT_TAG FBA040ECE9F1BDB6AE83FF78F6B60ADC8E3AE8B46DF1FACA842468E77E1A5B3C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riMaintenanceListComponent from './riMaintenanceList.component';
import riMaintenanceListService from './riMaintenanceList.svc';
import queryBuilder from "../../common/queryBuilder/queryBuilder";

let riMaintenanceList = angular.module('riMaintenanceList', [
	'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', queryBuilder.name
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.rimaintenance.rimaintenancelist', {
            url: '/rimaintenancelist',
            template: '<rimaintenancelist></rimaintenancelist>'
        });
})
.directive('rimaintenancelist', riMaintenanceListComponent)
.factory('riMaintenanceListService', riMaintenanceListService.factory);

export default riMaintenanceList;
