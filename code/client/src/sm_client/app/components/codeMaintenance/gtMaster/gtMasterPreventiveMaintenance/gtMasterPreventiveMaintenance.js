// LINT_TAG CD03EFEF3E5863DE35C6702E277F36198DADD464637E972C67F0DFA347B68218
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterPreventiveMaintenanceComponent from './gtMasterPreventiveMaintenance.component';
import gtMasterPreventiveMaintenanceService from './gtMasterPreventiveMaintenance.svc';
import maintenanceDetailsModule from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import procedurefindForm from '../../../common/procedureCodeFindForm/procedureCodeFindForm';

let gtMasterPreventiveMaintenance = angular.module('gtMasterPreventiveMaintenance', [
	'ui.router','dx','ngSanitize','app.common', 'grid', procedurefindForm.name, SupplierFindForm.name, maintenanceDetailsModule.name
<<<<<<< .mine
	'ui.router','dx','ngSanitize','app.common', 'grid', procedurefindForm.name, SupplierFindForm.name

=======
    'ui.router','dx','ngSanitize','app.common', 'grid',
    maintenanceDetailsModule.name
>>>>>>> .theirs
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