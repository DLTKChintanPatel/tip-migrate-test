// LINT_TAG 3DFCB53A4F92C49F73977899EF79D7E6A977D2B832BBE7E9B03B34AAEE40510A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import activationComponent from './activation.component';
import activationService from './activation.svc';

let RiParamsActivation = angular.module('riParametersActivation', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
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