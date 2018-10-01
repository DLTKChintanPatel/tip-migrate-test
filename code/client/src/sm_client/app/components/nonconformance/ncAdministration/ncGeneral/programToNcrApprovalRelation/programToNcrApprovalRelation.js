// LINT_TAG D97E855453A64E70820D4B34ED8B737B718ABECBA95219224FA30B4070FA2C06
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