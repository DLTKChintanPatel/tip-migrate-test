// LINT_TAG A13373D9F7BC74E22F5AA98934571BB1AEE0577DA622856A0A15A8262C1389AB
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