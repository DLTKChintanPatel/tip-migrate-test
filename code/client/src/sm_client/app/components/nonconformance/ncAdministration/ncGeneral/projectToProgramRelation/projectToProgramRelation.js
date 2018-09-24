// LINT_TAG 9ED1A7ACE22C4F8BB97B4B50004B9D76D887109E475B2E549B314834AA6F6BD1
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