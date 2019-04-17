// LINT_TAG C2DBC8E7E903E5DA967A5F2713281F66F6BD25A39CEFE9E30B838BECE0C2BF8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToPlanApprovalRelationFormViewComponent from './programToPlanApprovalRelationFormView.component';
import programToPlanApprovalRelationFormViewService from './programToPlanApprovalRelationFormView.svc';
import loginIdFindFormModule from '../../../../common/loginIdFindForm/loginIdFindForm';

let programToPlanApprovalRelationFormView = angular.module( 'programtoplanapprovalrelationformview', [
    'ui.router',
    'ui.bootstrap',
    loginIdFindFormModule.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtoplanapprovalrelation.programtoplanapprovalrelationformview', {
                url:      '/programtoplanapprovalrelationformview',
                template: '<programtoplanapprovalrelationformview></programtoplanapprovalrelationformview>'
            } );
    } )
    .directive( 'programtoplanapprovalrelationformview', programToPlanApprovalRelationFormViewComponent )
    .factory( 'programToPlanApprovalRelationFormViewService', programToPlanApprovalRelationFormViewService.factory );
export default programToPlanApprovalRelationFormView;