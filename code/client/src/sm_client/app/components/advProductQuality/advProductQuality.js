// // LINT_TAG 88FEB229C7872468C43F513A7AA4025E047F6FD2A89246EBBC8E991C041EFE6
// 'use strict';
// import angular from 'angular';
// import 'angular-ui';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import 'angular-ui-sortable';
// import messageDialogBox from '../messageDialogBox/messageDialogBox';
// import tipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
// import tipqaUi from '../common/tipqaui/tipqaUi';
// import advProductQualityComponent from './advProductQuality.component';
// import advProductQualityDomain from './advProductQuality.domain';
// import advProductQualityService from './advProductQuality.svc';
// import apqList from './apqList/apqList';
// import apqIdentification from './apqIdentification/apqIdentification';
// import apqClosure from './apqClosure/apqClosure';
// import apqProcessing from './apqProcessing/apqProcessing';
// import apqSubscription from './apqSubscription/apqSubscription';
// import apqApprovals from './apqApprovals/apqApprovals';
// import apqTaskPlan from './apqTaskPlan/apqTaskPlan';
// import apqActionHistory from './apqActionHistory/apqActionHistory';
// import ReassigneeFindForm from  '../common/reassigneeFindForm/reassigneeFindForm';
// import apqStatusPresentationModal from "./apqTaskPlan/apqStatusPresentationModal/apqStatusPresentationModal";

// let advProductQuality = angular.module('app.advproductquality', [
//     'ui.router',
//     'ui.bootstrap',
//     messageDialogBox.name,
//     tipAdminUIDrawer.name,
//     tipqaUi.name,
//     apqList.name,
//     apqIdentification.name,
//     apqClosure.name,
//     apqProcessing.name,
//     apqSubscription.name,
//     ReassigneeFindForm.name,
//     apqApprovals.name,
//     apqTaskPlan.name,
//     apqActionHistory.name,
//     apqStatusPresentationModal.name
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.advproductquality', {
//                 "abstract": true,
//                 "url":      '/advproductquality',
//                 "template": '<advproductquality></advproductquality>'
//             });
//     })
//     .directive('advproductquality', advProductQualityComponent)
//     .factory('advProductQualityDomain', advProductQualityDomain.factory)
//     .factory('advProductQualityService', advProductQualityService.factory);
// export default advProductQuality;
