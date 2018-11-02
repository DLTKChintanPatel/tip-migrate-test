// LINT_TAG E3CFFE6D079FB879E25C93F17216FE9CC59D00D2916327CD6B08CFDB61F9B6C0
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
