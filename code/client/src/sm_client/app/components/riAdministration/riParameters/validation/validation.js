// LINT_TAG 5A10A448E3C81749137F4E512BB7F8A36DBFD6DD802F393131D04EB9B87E91FC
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