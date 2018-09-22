// LINT_TAG 3EEF488FFD258AA979977EFCB155C5160DAC17AEE3CBE72B3CFFD1A1BAB989ED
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