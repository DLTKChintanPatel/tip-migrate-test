// LINT_TAG D427F85733256677B74C30EB91E3491A2CA5BF8C0C2A02B4CC08663C354012AC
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
