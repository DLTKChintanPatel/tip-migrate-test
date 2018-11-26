// LINT_TAG 1CCA6C966986352C20720AD55F5969622E6FB18E6BC48E53BFA0BE0A46DD70E7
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