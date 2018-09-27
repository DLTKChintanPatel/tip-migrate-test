// LINT_TAG 5E9E9FEE5838F6DB4CD8271E33224F80513F9A48C602568AE919602D2BA9FA36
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