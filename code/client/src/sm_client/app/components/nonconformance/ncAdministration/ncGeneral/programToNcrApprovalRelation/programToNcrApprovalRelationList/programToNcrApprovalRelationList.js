// LINT_TAG 4D6D21E51137E25EF417F7D060471F8CF3451A2ADBDF39899CB38E47B5974CF4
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