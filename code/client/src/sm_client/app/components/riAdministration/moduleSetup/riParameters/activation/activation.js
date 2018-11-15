// LINT_TAG 1B8BDAAD147DE536EE4408B7CEB20CCDAC5FE4303661674F3B731AFA4CEAA1F2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import activationComponent from './activation.component';
import activationService from './activation.svc';

let RiParamsActivation = angular.module('riParametersActivation', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.activation', {
                url: '/activation',
                template: '<riparametersactivation></riparametersactivation>'
            });
    })
.directive('riparametersactivation', activationComponent)
.factory('activationService', activationService.factory);

export default RiParamsActivation;