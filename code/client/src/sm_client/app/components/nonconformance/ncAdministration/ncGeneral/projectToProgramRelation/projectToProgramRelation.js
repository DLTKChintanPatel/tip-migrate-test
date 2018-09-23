// LINT_TAG C6659C997A4939A4CF6026D832E4233B2F67F0CF41D9FE70DD566F1DAA7B65D7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import projectToProgramRelationComponent from './projectToProgramRelation.component.js';
import projectToProgramRelationDomain from './projectToProgramRelation.domain';
import projectToProgramRelationService from './projectToProgramRelation.svc';
import 'angular-ui-sortable';
import projectToProgramRelationQuery from './projectToProgramRelationQuery/projectToProgramRelationQuery';
import projectToProgramRelationList from './projectToProgramRelationList/projectToProgramRelationList';
import projectToProgramRelationProgramCode from './projectToProgramRelationProgramCode/projectToProgramRelationProgramCode';



let projectToProgramRelation = angular.module( 'app.projecttoprogramrelation', [
    'ui.router',
    'ui.bootstrap',
    projectToProgramRelationList.name,
    projectToProgramRelationQuery.name,
    projectToProgramRelationProgramCode.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.projecttoprogramrelation', {
                "abstract": true,
                "url":      '/projecttoprogramrelation',
                "template": '<projecttoprogramrelation></projecttoprogramrelation>'
            } );
    } )
    .directive( 'projecttoprogramrelation', projectToProgramRelationComponent )
    .factory( 'projecttoprogramrelationdomain', projectToProgramRelationDomain.factory )
    .factory( 'projecttoprogramrelationservice', projectToProgramRelationService.factory );
export default projectToProgramRelation;