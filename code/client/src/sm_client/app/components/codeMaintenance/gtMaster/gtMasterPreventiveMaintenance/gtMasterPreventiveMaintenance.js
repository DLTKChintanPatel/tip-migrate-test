// // LINT_TAG 113276CD06B723C9964FDCA396F5A6155B2FA79C0B29C0364EE8DAE292AB7DA5
// 'use strict';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import gtMasterPreventiveMaintenanceComponent from './gtMasterPreventiveMaintenance.component';
// import gtMasterPreventiveMaintenanceService from './gtMasterPreventiveMaintenance.svc';
// import maintenanceDetailsModule from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails';
// import procedurefindForm from '../../../common/procedureCodeFindForm/procedureCodeFindForm';
// import SupplierFindForm from  '../../../common/supplierFindForm/supplierFindForm';

// let gtMasterPreventiveMaintenance = angular.module('gtMasterPreventiveMaintenance', [
//     'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', procedurefindForm.name, SupplierFindForm.name, maintenanceDetailsModule.name
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.gtmaster.gtmasterpreventivemaintenance', {
//                 "url":      '/gtmasterpreventivemaintenance',
//                 "template": '<gtmasterpreventivemaintenance></gtmasterpreventivemaintenance>'
//             });
//     })
//     .directive('gtmasterpreventivemaintenance', gtMasterPreventiveMaintenanceComponent)
//     .factory('gtMasterPreventiveMaintenanceService', gtMasterPreventiveMaintenanceService.factory);

// export default gtMasterPreventiveMaintenance;