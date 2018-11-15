// LINT_TAG 6F428BE7FDDD5C015CE6028FC926C2F52C0B23BB3EA27E5ED78626D03981D26D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import reportSetupComponent from './reportSetup.component';
import reportSetupService from './reportSetup.svc';

let RiParamsReportSetup = angular.module('riParametersReportSetup', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.reportsetup', {
                url: '/reportsetup',
                template: '<riparametersreportsetup></riparametersreportsetup>'
            });
    })
.directive('riparametersreportsetup', reportSetupComponent)
.factory('reportSetupService', reportSetupService.factory);

export default RiParamsReportSetup;