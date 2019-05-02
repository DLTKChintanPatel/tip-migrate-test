// LINT_TAG A1DE79776E17F44FF9A7A27BA36A0F0BCCC257F8E7B1990E4D22329526D3D7D0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import planningApprovalTypeFormViewComponent from './planningApprovalTypeFormView.component';
import planningApprovalTypeFormViewService from './planningApprovalTypeFormView.svc';
import reassigneeFindForm from '../../../../common/reassigneeFindForm/reassigneeFindForm';

let planningApprovalTypeFormView = angular.module( 'planningApprovalTypeFormView', [
    'ui.router',
    'ui.bootstrap',
     reassigneeFindForm.name
    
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