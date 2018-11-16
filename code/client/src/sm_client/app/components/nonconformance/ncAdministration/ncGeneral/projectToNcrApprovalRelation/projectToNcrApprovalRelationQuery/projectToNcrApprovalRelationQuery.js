// LINT_TAG 60276136D39036728C7F6B4FC303634A5F1131D03C668E4017EE7448C9B9CFDC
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