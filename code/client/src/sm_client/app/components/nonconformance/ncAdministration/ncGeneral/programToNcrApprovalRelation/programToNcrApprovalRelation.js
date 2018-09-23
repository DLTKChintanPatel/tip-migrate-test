// LINT_TAG 2B892CE885607E3EDE97FD9F07AB1C4C06B9F66FF06B518C8208C672C7CB65B1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNcrApprovalRelationComponent from './programToNcrApprovalRelation.component.js';
import programToNcrApprovalRelationDomain from './programToNcrApprovalRelation.domain';
import programToNcrApprovalRelationService from './programToNcrApprovalRelation.svc';
import 'angular-ui-sortable';
import programToNcrApprovalRelationQuery from './programToNcrApprovalRelationQuery/programToNcrApprovalRelationQuery';
import programToNcrApprovalRelationList from './programToNcrApprovalRelationList/programToNcrApprovalRelationList';
import programToNcrApprovalRelationResult from './programToNcrApprovalRelationResult/programToNcrApprovalRelationResult';



let programToNcrApprovalRelation = angular.module( 'app.programtoncrapprovalrelation', [
    'ui.router',
    'ui.bootstrap',
    programToNcrApprovalRelationList.name,
    programToNcrApprovalRelationQuery.name,
    programToNcrApprovalRelationResult.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtoncrapprovalrelation', {
                "abstract": true,
                "url":      '/programtoncrapprovalrelation',
                "template": '<programtoncrapprovalrelation></programtoncrapprovalrelation>'
            } );
    } )
    .directive( 'programtoncrapprovalrelation', programToNcrApprovalRelationComponent )
    .factory( 'programtoncrapprovalrelationdomain', programToNcrApprovalRelationDomain.factory )
    .factory( 'programtoncrapprovalrelationservice', programToNcrApprovalRelationService.factory );
export default programToNcrApprovalRelation;