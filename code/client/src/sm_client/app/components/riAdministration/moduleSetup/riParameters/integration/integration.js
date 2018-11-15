// LINT_TAG 10FFFE0AD46A1E246698F5769849B467DED2BBDD8D039CD8C132964A24DAD9AA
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