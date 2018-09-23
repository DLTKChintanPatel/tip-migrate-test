// LINT_TAG 1CF4E0E1E1C761C57B88B7194488DCBEE2B58D891EB5F8CEE7C526874893C539
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import projectToProgramRelationQueryComponent from './projectToProgramRelationQuery.component';
import projectToProgramRelationQueryService from './projectToProgramRelationQuery.svc';
import ProjectFindForm from '../../../../../common/projectFindForm/projectFindForm';

let projecttoprogramrelationquery = angular.module( 'projecttoprogramrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.projecttoprogramrelation.projecttoprogramrelationquery', {
                //"abstract": true,
                "url":      '/projecttoprogramrelationquery',
                "template": '<projecttoprogramrelationquery></projecttoprogramrelationquery>'
            } );
    } )
    .directive( 'projecttoprogramrelationquery', projectToProgramRelationQueryComponent )
    .factory( 'projectToProgramRelationQueryService', projectToProgramRelationQueryService.factory );
export default projecttoprogramrelationquery;