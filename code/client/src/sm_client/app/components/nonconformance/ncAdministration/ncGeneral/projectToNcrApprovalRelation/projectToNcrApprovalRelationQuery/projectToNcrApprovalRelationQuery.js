// LINT_TAG FDD2E9B7688488F4AC809ECFC6F18D70C34CF569AB5256A528E84EA6FF08A1E3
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