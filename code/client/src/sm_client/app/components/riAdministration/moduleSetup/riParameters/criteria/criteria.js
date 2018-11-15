// LINT_TAG 10FFFE0AD46A1E246698F5769849B467DED2BBDD8D039CD8C132964A24DAD9AA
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