// // LINT_TAG 98BE09A28819DA66918BE30B99D711C3E125929EACBDB822ABC04BB855A616C4
// 'use strict';
// import angular from 'angular';
// import 'angular-ui';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import itemMasterPartNumberService from '../../../../../../codeMaintenance/itemMaster/itemMasterPartNumber/itemMasterPartNumber.svc';
// import controller from '../../../../../../codeMaintenance/itemMaster/itemMasterPartNumber/itemMasterPartNumber.controller';
// import template from '../../../../../../codeMaintenance/itemMaster/itemMasterPartNumber/itemMasterPartNumber.html-modified.js';
//
// let itemMasterUiConfigPartNumberComponent = function() {
//     return {
//         template,
//         controller,
//         "restrict":         'E',
//         "controllerAs":     'vm',
//         "scope":            {},
//         "bindToController": true
//     };
// };
//
// let itemmasteruiconfigpartnumber = angular.module( 'itemmasteruiconfigpartnumber', [
//     'ui.router',
//     'ui.bootstrap'
// ] )
//     .config( ( $stateProvider, $urlRouterProvider )=>{
//         $urlRouterProvider.otherwise( '/' );
//
//         $stateProvider
//             .state( 'app.accesscontrol.acsecuritygroup.itemmasteruiconfig.partnumber', {
//                 //"abstract": true,
//                 "url":      '/partnumber',
//                 "template": '<itemmasteruiconfigpartnumber></itemmasteruiconfigpartnumber>'
//             } );
//     } )
//     .directive( 'itemmasteruiconfigpartnumber', itemMasterUiConfigPartNumberComponent )
//     .factory( 'itemMasterPartNumberService', itemMasterPartNumberService.factory );
// export default itemmasteruiconfigpartnumber;
