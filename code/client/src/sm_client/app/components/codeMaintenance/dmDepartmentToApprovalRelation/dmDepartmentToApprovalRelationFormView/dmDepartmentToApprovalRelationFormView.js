// LINT_TAG 2429C84CE523A8DB0552EA80C58EF9B0F6DBDBACC5DFDE1F45E88D62F909B9A4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmDepartmentToApprovalRelationFormViewComponent from './dmDepartmentToApprovalRelationFormView.component';
import dmDepartmentToApprovalRelationFormViewService from './dmDepartmentToApprovalRelationFormView.svc';
import Loginidfindform from '../../../common/loginIdFindForm/loginIdFindForm';

let dmdepartmenttoapprovalrelationformview = angular.module( 'dmdepartmenttoapprovalrelationformview', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationformview', {
                //"abstract": true,
                "url":      '/dmdepartmenttoapprovalrelationformview',
                "template": '<dmdepartmenttoapprovalrelationformview></dmdepartmenttoapprovalrelationformview>'
            } );
    } )
    .directive( 'dmdepartmenttoapprovalrelationformview', dmDepartmentToApprovalRelationFormViewComponent )
    .factory( 'dmDepartmentToApprovalRelationFormViewService', dmDepartmentToApprovalRelationFormViewService.factory );
export default dmdepartmenttoapprovalrelationformview;