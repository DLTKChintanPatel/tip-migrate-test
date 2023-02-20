// // LINT_TAG 539123F1A24EEC5EF8251ED6935CD4E7DE5D9203851C462B760B35C118BC41A5

// 'use strict';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import fmeListComponent from './fmeList.component';
// import fmeListService from './fmeList.svc';
// import queryBuilder from '../../common/queryBuilder/queryBuilder';

// let fmeList = angular.module('fmelist', [
//     'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
//     queryBuilder.name
// ])
//     .config(($stateProvider, $urlRouterProvider) => {
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.failuremodeeffects.fmelist', {
//                 "url":      '/fmelist',
//                 "template": '<fmelist></fmelist>',
//                 "params":   {
//                     "data": null
//                 }
//             });
//     })
//     .directive('fmelist', fmeListComponent)
//     .factory('fmeListService', fmeListService.factory);

// export default fmeList;
