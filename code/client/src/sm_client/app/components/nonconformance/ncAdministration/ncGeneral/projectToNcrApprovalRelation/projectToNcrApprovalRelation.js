// LINT_TAG BE610600D9EAE78C940F654A987AB6B3AA126B72C6E531B63B8E38691DB9B7B9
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