// LINT_TAG E1A1A807E7BFDA0D4F1A96E51FA4D8BB55E1E5BB73F870D1856F7D2ECCFDFEE3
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