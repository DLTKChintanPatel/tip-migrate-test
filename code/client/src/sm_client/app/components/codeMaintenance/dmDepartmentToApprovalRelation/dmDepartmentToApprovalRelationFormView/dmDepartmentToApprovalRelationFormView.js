// LINT_TAG CF46C8C40D991806E11060A16D2F292E74088819784F71864906E83AA9E1C59F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmDepartmentToApprovalRelationFormViewComponent from './dmDepartmentToApprovalRelationFormView.component';
import dmDepartmentToApprovalRelationFormViewService from './dmDepartmentToApprovalRelationFormView.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let dmdepartmenttoapprovalrelationformview = angular.module( 'dmdepartmenttoapprovalrelationformview', [
    'ui.router',
    'ui.bootstrap',
    loginIdFindForm.name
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