// // LINT_TAG 4F6BCB47586A698F8BF8292ECF73BA8EE469B82B5A123708360B92C8C7B02F4F
// 'use strict';
// import angular from 'angular';
// import 'angular-ui';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import Grid from '../../grid/grid';
// import * as dx from 'devextreme/dist/js/dx.all';
// import fmeTaskPlanComponent from './fmeTaskPlan.component';
// import FmeTaskPlanService from './fmeTaskPlan.svc';
// import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
// import LoginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
// import DetectionControlFindForm from '../../common/detectionControlFindForm/detectionControlFindForm';
// import PreventionControlFindForm from '../../common/preventionControlFindForm/preventionControlFindForm';
// import FailureModeFindForm from '../../common/failureModeFindForm/failureModeFindForm';
// import linkedCaCreationPromptModule from '../../common/linkedCaCreationPrompt/linkedCaCreationPrompt';

// let fmeTaskPlan = angular.module('fmeTaskPlan', [
//     'dx',
//     'ui.router',
//     'ui.bootstrap',
//     'ngSanitize',
//     linkedCaCreationPromptModule.name,
//     ZoomMemoForm.name,
//     Grid.name,
//     LoginIdFindForm.name,
//     DetectionControlFindForm.name,
//     PreventionControlFindForm.name,
//     FailureModeFindForm.name
// ]).config(($stateProvider, $urlRouterProvider) => {
//     $urlRouterProvider.otherwise('/');
//     $stateProvider.state('app.failuremodeeffects.fmetaskplan', {
//         "url":      '/fmetaskplan',
//         "template": '<fmetaskplan></fmetaskplan>'
//     });
// })
//     .directive('fmetaskplan', fmeTaskPlanComponent)
//     .factory('fmeTaskPlanService', FmeTaskPlanService.factory);

// export default fmeTaskPlan;
