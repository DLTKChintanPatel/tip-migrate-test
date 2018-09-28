// LINT_TAG 530AB2C8BB21D4D9D1AC47B0AC9EBA5FC0DEA4D95D501E8BE179A22022124047
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import projectToNcrApprovalRelationQueryComponent from './projectToNcrApprovalRelationQuery.component';
import projectToNcrApprovalRelationQueryService from './projectToNcrApprovalRelationQuery.svc';
import ProjectFindForm from '../../../../../common/projectFindForm/projectFindForm';

let projecttoncrapprovalrelationquery = angular.module( 'projecttoncrapprovalrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.projecttoncrapprovalrelation.projecttoncrapprovalrelationquery', {
                //"abstract": true,
                "url":      '/projecttoncrapprovalrelationquery',
                "template": '<projecttoncrapprovalrelationquery></projecttoncrapprovalrelationquery>'
            } );
    } )
    .directive( 'projecttoncrapprovalrelationquery', projectToNcrApprovalRelationQueryComponent )
    .factory( 'projectToNcrApprovalRelationQueryService', projectToNcrApprovalRelationQueryService.factory );
export default projecttoncrapprovalrelationquery;