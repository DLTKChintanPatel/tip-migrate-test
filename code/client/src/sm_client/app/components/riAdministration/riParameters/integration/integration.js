// LINT_TAG B1965918649C76DFC3F057B615C2FEFF83894DDAD5ACDCEF73C91D42A9BCF973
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