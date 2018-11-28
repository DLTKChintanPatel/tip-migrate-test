// LINT_TAG 2E58DA9311D410D4C840945371718EB597BDEE707EA6C1D974E9A8575D2C46FF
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