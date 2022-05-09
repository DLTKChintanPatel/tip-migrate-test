// LINT_TAG CB64F9CCA519D158B8E334B508B253418784802C465511D31DEBAC230C6C86DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';;
import snParamsValidationComponent from './snParamsValidation.component';
import snParamsValidationService from './snParamsValidation.svc';

let snParamsValidation = angular.module('snParamsValidation', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamsvalidation', {
                url: '/snparamsvalidation',
                template: '<snparamsvalidation></snparamsvalidation>',
            });
    })
.directive('snparamsvalidation', snParamsValidationComponent)
.factory('snParamsValidationService', snParamsValidationService.factory);

export default snParamsValidation;