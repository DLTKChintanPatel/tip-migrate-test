// LINT_TAG 4525353E0A3F100B3120CE34831D8C19CF5B922D164ADE6BEAB367E1447EB853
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