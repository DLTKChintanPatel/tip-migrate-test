// // LINT_TAG 9DA7FCEEDFB7FD8C13AC75F94F96761E501CF03375D182575E1249B9A30621F8
// 'use strict';
// import angular from 'angular';
// import 'angular-ui';
// import 'angular-ui-router';
// // import correctiveActionComponent from './correctiveAction.component';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'DevExpress/dist/js/dx.all';
// // import correctiveActionService from './correctiveAction.svc';
// import caList from './caList/caList';
// import caIdentification from './caIdentification/caIdentification';
// import caCauseCorrectiveAction from './caCauseCorrectiveAction/caCauseCorrectiveAction';
// import caClosure from './caClosure/caClosure';
// import caDiscrepancy from './caDiscrepancy/caDiscrepancy';
// import caApprovals from './caApprovals/caApprovals';
// import caFollowUp from './caFollowUp/caFollowUp';
// import caTaskPlan from './caTaskPlan/caTaskPlan';
// import caActionHistory from './caActionHistory/caActionHistory';
// /// import auditResult from './auditResult/auditResult';
// // import correctiveActionDomain from './correctiveAction.domain';
// import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
// import caType from './caAdministration/caModuleSetup/caType/caType';
// //import caReports from './caAdministration/caReports/caReports';
// import caLetter from './caAdministration/caModuleSetup/caLetter/caLetter';
// import caProcessReportType from './caAdministration/caModuleSetup/caProcessReportType/caProcessReportType';
// import 'angular-ui-sortable';
// import messageDialogBox from '../messageDialogBox/messageDialogBox';
// import LoginIdFindForm from '../common/loginIdFindForm/loginIdFindForm';
// import emailReport from './../common/emailReport/emailReport';

// let correctiveAction = angular.module('app.correctiveaction', [
//     'ui.router',
//     'ui.bootstrap',
//     // caList.name,
//     caIdentification.name,
//     caCauseCorrectiveAction.name,
//     caClosure.name,
//     caDiscrepancy.name,
//     caApprovals.name,
//     caFollowUp.name,
//     caTaskPlan.name,
//     caActionHistory.name,
//     'infodrilldownform',
//     caType.name,
//     //caReports.name,
//     caLetter.name,
//     caProcessReportType.name,
//     messageDialogBox.name,
//     LoginIdFindForm.name,
//     emailReport.name
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.correctiveaction', {
//                 "abstract": true,
//                 "url":      '/correctiveaction',
//                 "template": '<correctiveaction></correctiveaction>'
//             });
//     })
//     .directive('correctiveaction', correctiveActionComponent)
//     .factory('correctiveactiondomain', correctiveActionDomain.factory)
//     .factory('correctiveactionservice', correctiveActionService.factory);
// export default correctiveAction;