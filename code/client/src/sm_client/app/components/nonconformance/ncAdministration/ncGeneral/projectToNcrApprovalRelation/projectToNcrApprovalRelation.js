// LINT_TAG 6573F685B1943A52523816C55F1A1F5C7BCAEDAE5A5A4F8365F9CB190FB78643
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import projectToNcrApprovalRelationComponent from './projectToNcrApprovalRelation.component.js';
import projectToNcrApprovalRelationDomain from './projectToNcrApprovalRelation.domain';
import projectToNcrApprovalRelationService from './projectToNcrApprovalRelation.svc';
import 'angular-ui-sortable';
import projectToNcrApprovalRelationQuery from './projectToNcrApprovalRelationQuery/projectToNcrApprovalRelationQuery';
import projectToNcrApprovalRelationList from './projectToNcrApprovalRelationList/projectToNcrApprovalRelationList';
import projectToNcrApprovalRelationResult from './projectToNcrApprovalRelationResult/projectToNcrApprovalRelationResult';



let projectToNcrApprovalRelation = angular.module( 'app.projecttoncrapprovalrelation', [
    'ui.router',
    'ui.bootstrap',
    projectToNcrApprovalRelationList.name,
    projectToNcrApprovalRelationQuery.name,
    projectToNcrApprovalRelationResult.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.projecttoncrapprovalrelation', {
                "abstract": true,
                "url":      '/projecttoncrapprovalrelation',
                "template": '<projecttoncrapprovalrelation></projecttoncrapprovalrelation>'
            } );
    } )
    .directive( 'projecttoncrapprovalrelation', projectToNcrApprovalRelationComponent )
    .factory( 'projecttoncrapprovalrelationdomain', projectToNcrApprovalRelationDomain.factory )
    .factory( 'projecttoncrapprovalrelationservice', projectToNcrApprovalRelationService.factory );
export default projectToNcrApprovalRelation;