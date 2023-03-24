// // LINT_TAG B08AECF93DB6C0DF2AF381524E8DF142E25487AA0C0A7622DFF671D4A153AA86
// 'use strict';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import gtMasterToolStatusComponent from './gtMasterToolStatus.component';
// import gtMasterToolStatusService from './gtMasterToolStatus.svc';
// import CriticalityCodeFindForm from '../../../common/criticalityCodeFindForm/criticalityCodeFindForm';
// import AssetLimitaionFindForm from '../../../common/assetLimitaionFindForm/assetLimitaionFindForm';
// import LocationFindForm from '../../../common/locationFindForm/locationFindForm';
// import DepartmentFindForm from '../../../common/contractFindForm/contractFindForm';
// import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

// let gtMasterToolStatus = angular.module('gtMasterToolStatus', [
//     'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', CriticalityCodeFindForm.name, AssetLimitaionFindForm.name, LocationFindForm.name, DepartmentFindForm.name, 'infodrilldownform'
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.gtmaster.gtmastertoolstatus', {
//                 "url":      '/gtmastertoolstatus',
//                 "template": '<gtmastertoolstatus></gtmastertoolstatus>'
//             });
//     })
//     .directive('gtmastertoolstatus', gtMasterToolStatusComponent)
//     .factory('gtMasterToolStatusService', gtMasterToolStatusService.factory);

// export default gtMasterToolStatus;
