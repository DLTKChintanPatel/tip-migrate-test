// LINT_TAG B31AAE7776AC754FAAE601A0E74F58F4A72FDB0D171DFF80DA0A19C7A3E04B90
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