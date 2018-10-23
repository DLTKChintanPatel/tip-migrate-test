// LINT_TAG A73DD5C188C36907FEAE915B6BF471AC93C165DABDD8333EDD4F6B1ADFC2CF2C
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
