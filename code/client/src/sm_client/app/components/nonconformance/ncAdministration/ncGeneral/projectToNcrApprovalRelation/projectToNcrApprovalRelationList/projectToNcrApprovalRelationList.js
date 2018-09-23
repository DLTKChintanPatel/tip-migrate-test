// LINT_TAG EB62B32CD595325EF56AB48CC1CB7E1D8EFB41956C76971B25B777389B34D813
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