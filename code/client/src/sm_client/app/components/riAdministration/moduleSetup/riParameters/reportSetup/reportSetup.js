// LINT_TAG 10FFFE0AD46A1E246698F5769849B467DED2BBDD8D039CD8C132964A24DAD9AA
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