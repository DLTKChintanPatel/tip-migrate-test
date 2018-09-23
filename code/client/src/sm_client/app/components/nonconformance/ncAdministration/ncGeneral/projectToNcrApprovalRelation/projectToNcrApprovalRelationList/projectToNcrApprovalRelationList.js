// LINT_TAG B1228E51AA3B1EA4FE0D53E2D818CF9FF0CAD759F454772D6F571A7F40685BC2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import projectToNcrApprovalRelationListComponent from './projectToNcrApprovalRelationList.component';
import projectToNcrApprovalRelationListService from './projectToNcrApprovalRelationList.svc';

let projecttoncrapprovalrelationlist = angular.module( 'projecttoncrapprovalrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.projecttoncrapprovalrelation.projecttoncrapprovalrelationlist', {
                //"abstract": true,
                "url":      '/projecttoncrapprovalrelationlist',
                "template": '<projecttoncrapprovalrelationlist></projecttoncrapprovalrelationlist>'
            } );
    } )
    .directive( 'projecttoncrapprovalrelationlist', projectToNcrApprovalRelationListComponent )
    .factory( 'projectToNcrApprovalRelationListService', projectToNcrApprovalRelationListService.factory );
export default projecttoncrapprovalrelationlist;