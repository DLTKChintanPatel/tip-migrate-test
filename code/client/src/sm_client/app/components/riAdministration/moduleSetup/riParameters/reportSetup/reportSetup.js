// LINT_TAG 5BADB73EBA2D9E937E8F8CE2867D2ADC92B2734B80B446B13D951EB01FBD521B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import reportSetupComponent from './reportSetup.component';
import reportSetupService from './reportSetup.svc';

let RiParamsReportSetup = angular.module('riParametersReportSetup', [
	'ui.router', 'dx', 'ngSanitize', 'app.common'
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