// LINT_TAG 1296BF5D67C992DC1069E12AE08BFCA53E524B15DE0ED963123166BE2CA77BFA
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