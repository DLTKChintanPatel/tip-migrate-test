// 'use strict';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'devextreme/dist/js/dx.all';
// import sfeOperationNotesComponent from './sfeOperationNotes.component';
// import sfeOperationNotesService from './sfeOperationNotes.svc';
//
// let sfeOperationNotes = angular.module('sfeOperationNotes', [
// 	'ui.router','dx','ngSanitize','app.common',
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');
//
//         $stateProvider
//             .state('app.shopfloorexecution.sfeoperationnotes', {
//                 url: '/sfeoperationnotes',
//                 template: '<sfeoperationnotes></sfeoperationnotes>'
//             });
//     })
// .directive('sfeoperationnotes', sfeOperationNotesComponent)
// .factory('sfeOperationNotesService', sfeOperationNotesService.factory);
//
// export default sfeOperationNotes;