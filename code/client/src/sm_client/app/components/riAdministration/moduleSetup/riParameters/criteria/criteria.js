// LINT_TAG 8D677802EFFEF8C8B69BCC8B517C123B862119DA09A4C55506B0A6D4B44A997A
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