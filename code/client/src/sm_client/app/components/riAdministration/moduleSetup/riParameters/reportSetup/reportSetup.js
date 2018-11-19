// LINT_TAG 91219F7C5399D66F666A89B55789DDEBCE858DBC108675E3D2CAC2874EBC1922
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import reportSetupComponent from './reportSetup.component';
import reportSetupService from './reportSetup.svc';
import zoomMemoForm from '../../../../common/zoomMemoForm/zoomMemoForm';

let RiParamsReportSetup = angular.module('riParametersReportSetup', [
	'ui.router', 'dx', 'ngSanitize', 'app.common', zoomMemoForm.name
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