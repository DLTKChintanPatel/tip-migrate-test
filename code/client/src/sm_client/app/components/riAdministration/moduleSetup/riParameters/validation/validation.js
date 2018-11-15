// LINT_TAG 10FFFE0AD46A1E246698F5769849B467DED2BBDD8D039CD8C132964A24DAD9AA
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