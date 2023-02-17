// // LINT_TAG F3F71802DDDAEBECEDF5BED0E4C6657D08924881B046B7FDFDB398DE5D3EC1E2
// 'use strict';
// import angular from 'angular';
// import 'angular-ui';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import itemMasterQueryService from '../../../../../../codeMaintenance/itemMaster/itemMasterQuery/itemMasterQuery.svc';
// import controller from '../../../../../../codeMaintenance/itemMaster/itemMasterQuery/itemMasterQuery.controller';
// import template from '../../../../../../codeMaintenance/itemMaster/itemMasterQuery/itemMasterQuery.html-modified.js';
//
// let itemMasterUiConfigQueryComponent = function() {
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
// let itemmasteruiconfigquery = angular.module( 'itemmasteruiconfigquery', [
//     'ui.router',
//     'ui.bootstrap'
// ] )
//     .config( ( $stateProvider, $urlRouterProvider )=>{
//         $urlRouterProvider.otherwise( '/' );
//
//         $stateProvider
//             .state( 'app.accesscontrol.acsecuritygroup.itemmasteruiconfig.query', {
//                 //"abstract": true,
//                 "url":      '/query',
//                 "template": '<itemmasteruiconfigquery></itemmasteruiconfigquery>'
//             } );
//     } )
//     .directive( 'itemmasteruiconfigquery', itemMasterUiConfigQueryComponent )
//     .factory( 'itemMasterQueryService', itemMasterQueryService.factory );
// export default itemmasteruiconfigquery;