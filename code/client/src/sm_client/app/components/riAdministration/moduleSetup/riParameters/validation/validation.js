// LINT_TAG 5DA213642890B6ABD2863C9584CB69DC20846F806A9EB7237F949E527AC27B51
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import validationComponent from './validation.component';
import validationService from './validation.svc';

let RiParamsValidation = angular.module('riParametersValidation', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.validation', {
                url: '/validation',
                template: '<riparametersvalidation></riparametersvalidation>'
            });
    })
.directive('riparametersvalidation', validationComponent)
.factory('validationService', validationService.factory);

export default RiParamsValidation;