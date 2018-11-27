// LINT_TAG B60AF2A1DAF340D4D6C6ABDC21C75A1D70B4C61CA115B97E4A681218236A320B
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