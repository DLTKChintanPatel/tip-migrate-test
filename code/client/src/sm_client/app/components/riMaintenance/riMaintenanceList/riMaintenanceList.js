// LINT_TAG 3D7512D95A70A1F4A8B600CE095E079A85CB59C3BC9182CC74CDBD6904BC7C34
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
