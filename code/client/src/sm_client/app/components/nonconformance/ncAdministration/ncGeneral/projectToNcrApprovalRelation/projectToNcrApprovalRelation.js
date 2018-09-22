// LINT_TAG D8F5E9414A94D17E2FA7E118B976D4989B7A4C906169F0A9675581DE357EDC53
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