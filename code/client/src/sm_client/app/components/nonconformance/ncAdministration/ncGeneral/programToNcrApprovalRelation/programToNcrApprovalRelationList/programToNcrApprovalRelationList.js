// LINT_TAG B7196A240B9FD3070021D500290E66C053260C53EE8DD3D5D2F84E1BE29FC1C0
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