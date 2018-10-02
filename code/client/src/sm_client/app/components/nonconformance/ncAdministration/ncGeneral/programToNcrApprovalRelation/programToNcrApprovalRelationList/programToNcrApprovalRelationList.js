// LINT_TAG 8E5996836D45A4AA7BE2AC8AAA868EC9901132A990390B05803075B724E75F3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNcrApprovalRelationListComponent from './programToNcrApprovalRelationList.component';
import programToNcrApprovalRelationListService from './programToNcrApprovalRelationList.svc';

let programtoncrapprovalrelationlist = angular.module( 'programtoncrapprovalrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtoncrapprovalrelation.programtoncrapprovalrelationlist', {
                //"abstract": true,
                "url":      '/programtoncrapprovalrelationlist',
                "template": '<programtoncrapprovalrelationlist></programtoncrapprovalrelationlist>'
            } );
    } )
    .directive( 'programtoncrapprovalrelationlist', programToNcrApprovalRelationListComponent )
    .factory( 'programToNcrApprovalRelationListService', programToNcrApprovalRelationListService.factory );
export default programtoncrapprovalrelationlist;