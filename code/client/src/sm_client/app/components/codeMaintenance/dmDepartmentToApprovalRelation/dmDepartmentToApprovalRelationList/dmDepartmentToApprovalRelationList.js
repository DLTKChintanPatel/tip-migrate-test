// LINT_TAG 8E5996836D45A4AA7BE2AC8AAA868EC9901132A990390B05803075B724E75F3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmDepartmentToApprovalRelationListComponent from './dmDepartmentToApprovalRelationList.component';
import dmDepartmentToApprovalRelationListService from './dmDepartmentToApprovalRelationList.svc';

let dmdepartmenttoapprovalrelationlist = angular.module( 'dmdepartmenttoapprovalrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationlist', {
                //"abstract": true,
                "url":      '/dmdepartmenttoapprovalrelationlist',
                "template": '<dmdepartmenttoapprovalrelationlist></dmdepartmenttoapprovalrelationlist>'
            } );
    } )
    .directive( 'dmdepartmenttoapprovalrelationlist', dmDepartmentToApprovalRelationListComponent )
    .factory( 'dmDepartmentToApprovalRelationListService', dmDepartmentToApprovalRelationListService.factory );
export default dmdepartmenttoapprovalrelationlist;