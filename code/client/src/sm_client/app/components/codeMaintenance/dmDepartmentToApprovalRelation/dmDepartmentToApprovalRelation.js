// LINT_TAG DAD6EA3BDC285387A90BDFC667B7F2D28EF165CBB443C58F90477102FBD256DB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmDepartmentToApprovalRelationComponent from './dmDepartmentToApprovalRelation.component.js';
import dmDepartmentToApprovalRelationDomain from './dmDepartmentToApprovalRelation.domain';
import dmDepartmentToApprovalRelationService from './dmDepartmentToApprovalRelation.svc';
import 'angular-ui-sortable';
import dmDepartmentToApprovalRelationQuery from './dmDepartmentToApprovalRelationQuery/dmDepartmentToApprovalRelationQuery';
import dmDepartmentToApprovalRelationList from './dmDepartmentToApprovalRelationList/dmDepartmentToApprovalRelationList';
import dmDepartmentToApprovalRelationFormView from './dmDepartmentToApprovalRelationFormView/dmDepartmentToApprovalRelationFormView';


let dmDepartmentToApprovalRelation = angular.module( 'app.dmdepartmenttoapprovalrelation', [
    'ui.router',
    'ui.bootstrap',
    dmDepartmentToApprovalRelationList.name,
    dmDepartmentToApprovalRelationQuery.name,
    dmDepartmentToApprovalRelationFormView.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmdepartmenttoapprovalrelation', {
                "abstract": true,
                "url":      '/dmdepartmenttoapprovalrelation',
                "template": '<dmdepartmenttoapprovalrelation></dmdepartmenttoapprovalrelation>'
            } );
    } )
    .directive( 'dmdepartmenttoapprovalrelation', dmDepartmentToApprovalRelationComponent )
    .factory( 'dmdepartmenttoapprovalrelationdomain', dmDepartmentToApprovalRelationDomain.factory )
    .factory( 'dmdepartmenttoapprovalrelationservice', dmDepartmentToApprovalRelationService.factory );
export default dmDepartmentToApprovalRelation;