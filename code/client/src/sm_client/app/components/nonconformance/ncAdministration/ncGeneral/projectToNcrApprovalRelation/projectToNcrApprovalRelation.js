// LINT_TAG 4885CD44F7BC5B9C1057EAA94AF688948A5E8BCE63BBD0A115B1E93E7D4099B7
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