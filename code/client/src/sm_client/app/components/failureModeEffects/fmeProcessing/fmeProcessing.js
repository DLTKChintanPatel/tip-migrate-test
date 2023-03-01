// // LINT_TAG 43CF361AFF1FEAECAB2C656C63BB4C585837029E279D6F75392F6C65DB1C6646
// 'use strict';
// import 'angular-ui';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'devextreme/dist/js/dx.all';
// import Grid from '../../grid/grid';
// import fmeProcessingService from './fmeProcessing.svc';
// import fmeProcessingComponent from './fmeProcessing.component';

// let fmeProcessing = angular.module('fmeProcessing', [
//     'ui.router', 'dx', 'ngSanitize', 'app.common',
//     Grid.name
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.failuremodeeffects.fmeprocessing', {
//                 "url":      '/fmeprocessing',
//                 "template": '<fmeprocessing></fmeprocessing>'
//             });
//     })
//     .directive('fmeprocessing', fmeProcessingComponent)
//     .factory('fmeProcessingService', fmeProcessingService.factory);

// export default fmeProcessing;