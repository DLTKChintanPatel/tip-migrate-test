// LINT_TAG 2F997496761584D006EF0B92C0D1C5BAE3F1EACA440881A32C196C27DE51589F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import locationCodeFormViewComponent from './locationCodeFormView.component';
import locationCodeFormViewService from './locationCodeFormView.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let locationCodeFormView = angular.module('locationCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid', loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.locationcode.locationcodeformview', {
                url: '/locationcodeformview',
                template: '<locationcodeformview></locationcodeformview>'
            });
    })
.directive('locationcodeformview', locationCodeFormViewComponent)
.factory('locationCodeFormViewService', locationCodeFormViewService.factory);

export default locationCodeFormView;
