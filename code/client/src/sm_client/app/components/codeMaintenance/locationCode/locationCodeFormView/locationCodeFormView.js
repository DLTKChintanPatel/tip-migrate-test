// LINT_TAG 485DDF53C1F46369BF26A24DBD25F2525976FB08DC49D0D32BED1D7971700B1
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
