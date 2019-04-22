// LINT_TAG C2DBC8E7E903E5DA967A5F2713281F66F6BD25A39CEFE9E30B838BECE0C2BF8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import planningApprovalTypeFormViewComponent from './planningApprovalTypeFormView.component';
import planningApprovalTypeFormViewService from './planningApprovalTypeFormView.svc';
import loginIdFindFormModule from '../../../../common/loginIdFindForm/loginIdFindForm';

let planningApprovalTypeFormView = angular.module( 'planningApprovalTypeFormView', [
    'ui.router',
    'ui.bootstrap',
    loginIdFindFormModule.name
    
] )
.config( ( $stateProvider, $urlRouterProvider )=>{
    $urlRouterProvider.otherwise( '/' );

    $stateProvider
        .state( 'app.planningapprovaltype.planningapprovaltypeformview', {
            url:      '/planningapprovaltypeformview',
            template: '<planningapprovaltypeformview></planningapprovaltypeformview>'
        } );
} )
.directive( 'planningapprovaltypeformview', planningApprovalTypeFormViewComponent)
.factory( 'planningApprovalTypeFormViewService', planningApprovalTypeFormViewService.factory );
export default planningApprovalTypeFormView;