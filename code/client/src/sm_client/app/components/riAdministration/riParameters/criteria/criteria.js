// LINT_TAG C9B774AA1787237365FC9507C2E5CECA1A6D25384DAD0C433D9DE2EF2DC04045
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import criteriaComponent from './criteria.component';
import criteriaService from './criteria.svc';

let RiParamsCriteria = angular.module('riParametersCriteria', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.criteria', {
                url: '/criteria',
                template: '<riparameterscriteria></riparameterscriteria>'
            });
    })
.directive('riparameterscriteria', criteriaComponent)
.factory('criteriaService', criteriaService.factory);

export default RiParamsCriteria;