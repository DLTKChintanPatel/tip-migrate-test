// LINT_TAG 42BAD4A54A3E7D4EBEBC424A7846666A5DACEFA5F35128AE4C5291D981968575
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