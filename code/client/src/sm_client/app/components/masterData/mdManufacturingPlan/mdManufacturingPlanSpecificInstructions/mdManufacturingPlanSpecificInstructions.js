// // LINT_TAG 4E46AC6F607D0CA1AF66F68D6E34E1AD80FDA66BE8B6601F706C785869D3BCC2
// 'use strict';

// import angular from 'angular';
// import 'angular-ui';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import 'angular-ui-sortable';

// import mfgSpecificInstructionQuery from './MdMfgSpecificInstructionQuery/MdMfgSpecificInstructionQuery';
// import mfgSpecificInstructionList from './MdMfgSpecificInstructionList/MdMfgSpecificInstructionList';
// import mfgSpecificInstructionDetails from './MdMfgSpecificInstructionDetails/MdMfgSpecificInstructionDetails';

// import specificInstructionComponent from '../../../codeMaintenance/specificInstruction/specificInstruction.component';
// import mdManufacturingPlanSpecificInstructionApprovals from './mdManufacturingPlanSpecificInstructionsApprovals/mdManufacturingPlanSpecificInstructionsApprovals';

// let mdManufacturingPlanSpecificInstructions = angular.module('mdManufacturingPlanSpecificInstructions', [
//     'ui.router',
//     'ui.bootstrap',
//     mfgSpecificInstructionQuery.name,
//     mfgSpecificInstructionList.name,
//     mfgSpecificInstructionDetails.name,
//     mdManufacturingPlanSpecificInstructionApprovals.name
// ])
//     .config(($stateProvider, $urlRouterProvider)=> {
//         $urlRouterProvider.otherwise('/');
//         $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions', {
//             "url":      '/mdmanufacturingplanspecificinstructions',
//             "template": '<mdmanufacturingplanspecificinstructions></mdmanufacturingplanspecificinstructions>'
//         });
//     })
//     .directive('mdmanufacturingplanspecificinstructions', specificInstructionComponent);

// export default mdManufacturingPlanSpecificInstructions;