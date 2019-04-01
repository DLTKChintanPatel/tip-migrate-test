// LINT_TAG 598F5DAAC2ABB3773D079C2F51FF6788EAFF9A7576B592C2A79DABCC3CB008C2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import validationComponent from './validation.component';

let Validation = angular.module('imsetupValidation', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.imsetup.validation', {
                url: '/validation',
                template: '<imsetupvalidation></imsetupvalidation>'
            });
    })
.directive('imsetupvalidation', validationComponent);

export default Validation;