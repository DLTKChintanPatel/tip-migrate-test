// LINT_TAG EB404232B7E219D8FC4A5869D0DA2F3A1DAA2BD78699DB3605B48C3CDA62127C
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