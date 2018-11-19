// LINT_TAG FC3A609BD44F8BF51FBD6DDB30BAF7F0257E4D8BC69A03D2BE78D666D53D2401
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