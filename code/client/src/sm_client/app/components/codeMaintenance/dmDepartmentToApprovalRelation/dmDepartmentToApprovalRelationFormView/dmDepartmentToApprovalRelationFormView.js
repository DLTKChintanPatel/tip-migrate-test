// LINT_TAG CFE64A25572C255348094D15D5071C5C9E67BFAB50BE3CCC6A24003110D8727
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmDepartmentToApprovalRelationFormViewComponent from './dmDepartmentToApprovalRelationFormView.component';
import dmDepartmentToApprovalRelationFormViewService from './dmDepartmentToApprovalRelationFormView.svc';
import reassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';

let dmdepartmenttoapprovalrelationformview = angular.module( 'dmdepartmenttoapprovalrelationformview', [
    'ui.router',
    'ui.bootstrap',
    reassigneeFindForm.name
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