// LINT_TAG D1784FB8590E2828E5004A4E8FE26E95A7FED1D103667A2AE626C4D8CA925936
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import serialNumAssignmentsTransactionsComponent from './serialNumAssignmentsTransactions.component';
import serialNumAssignmentsTransactionsService from './serialNumAssignmentsTransactions.svc';

let serialnumassignmentstransactions = angular.module( 'serialnumassignmentstransactions', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.serialnumassignments.serialnumassignmentstransactions', {
                //"abstract": true,
                "url":      '/serialnumassignmentstransactions',
                "template": '<serialnumassignmentstransactions></serialnumassignmentstransactions>'
            } );
    } )
    .directive( 'serialnumassignmentstransactions', serialNumAssignmentsTransactionsComponent )
    .factory( 'serialNumAssignmentsTransactionsService', serialNumAssignmentsTransactionsService.factory );
export default serialnumassignmentstransactions;
