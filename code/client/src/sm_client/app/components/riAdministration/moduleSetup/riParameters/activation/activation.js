// LINT_TAG 7C6E4D35E988F10E62A2913AFAFFC2197BA549725DC367E6A341CFC92ECD0C50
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