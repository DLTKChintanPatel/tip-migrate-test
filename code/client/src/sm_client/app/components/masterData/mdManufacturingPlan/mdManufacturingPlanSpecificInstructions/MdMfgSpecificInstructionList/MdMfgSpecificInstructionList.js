// // LINT_TAG AE51668054A4358D034899FBCDAD98E6B2075F4F384A03358978A9BCEB4AB746
// 'use strict';
// import angular from 'angular';
// import 'angular-ui';
// import 'angular-ui-router';
// import specificInstructionListComponent from '../../../../codeMaintenance/specificInstruction/specificInstructionList/specificInstructionList.component';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'devextreme/dist/js/dx.all';

// let mfgSpecificInstructionList = angular.module('mfgspecificinstructionlist', [
//     'ui.router', 'dx', 'ngSanitize', 'ui.sortable'
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist', {
//                 "url":      '/mfgspecificinstructionlist',
//                 "template": '<mfgspecificinstructionlist></mfgspecificinstructionlist>'
//             });
//     })
//     .directive('mfgspecificinstructionlist', specificInstructionListComponent);

// export default mfgSpecificInstructionList;