// LINT_TAG 90BAD6A03E4910EB729702250DFBA3A234E108F34D963FC411C97BB66B93CE98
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
