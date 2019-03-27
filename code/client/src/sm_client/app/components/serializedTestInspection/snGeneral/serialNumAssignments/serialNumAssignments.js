// LINT_TAG 2406C76EBF942FF1AEEE5CB5909513F11BFB0F087446D6976F16084061CFE932
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import serialNumAssignmentsComponent from './serialNumAssignments.component.js';
import serialNumAssignmentsDomain from './serialNumAssignments.domain.js';
import serialNumAssignmentsService from './serialNumAssignments.svc.js';

import serialNumAssignmentsQuery from './serialNumAssignmentsQuery/serialNumAssignmentsQuery.js';
import serialNumAssignmentsList from './serialNumAssignmentsList/serialNumAssignmentsList.js';
import serialNumAssignmentsFormView from './serialNumAssignmentsFormView/serialNumAssignmentsFormView.js';
// import serialNumAssignmentsTrans from './serialNumAssignmentsTrans/serialNumAssignmentsTrans.js';

import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import workOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';



let serialNumAssignments = angular.module( 'app.serialnumassignments', [
    'ui.router',
    'ui.bootstrap',
    serialNumAssignmentsQuery.name,
    serialNumAssignmentsList.name,
    serialNumAssignmentsFormView.name,
    // serialNumAssignmentsTrans.name,
    'partnumberfindform',
    'workorderfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.serialnumassignments', {
                "abstract": true,
                "url":      '/serialnumassignments',
                "template": '<serialnumassignments></serialnumassignments>'
            } );
    } )
    .directive( 'serialnumassignments', serialNumAssignmentsComponent )
    .factory( 'serialnumassignmentsdomain', serialNumAssignmentsDomain.factory )
    .factory( 'serialnumassignmentsservice', serialNumAssignmentsService.factory );
export default serialNumAssignments;
