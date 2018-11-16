// LINT_TAG B127BC27D0AD501A200556DFEE08F3A7AF053EFAB9105B1E765269E9283952A2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import integrationComponent from './integration.component';
import integrationService from './integration.svc';

let RiParamsIntegration = angular.module('riParametersIntegration', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.integration', {
                url: '/integration',
                template: '<riparametersintegration></riparametersintegration>'
            });
    })
.directive('riparametersintegration', integrationComponent)
.factory('integrationService', integrationService.factory);

export default RiParamsIntegration;