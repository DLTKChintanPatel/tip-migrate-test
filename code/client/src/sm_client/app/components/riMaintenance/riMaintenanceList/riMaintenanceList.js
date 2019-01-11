// LINT_TAG E8B5A0A782B4D1053BD370634F60B4142B55F68436549AF787074619E0EBFE3D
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
