// LINT_TAG 5C7F8BB8C34DBE9A3837185B77D1086BCCAF5D823874D01401C619DF1085A13F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import criteriaComponent from './criteria.component';
import criteriaService from './criteria.svc';
import reassigneeFindForm from "../../../common/reassigneeFindForm/reassigneeFindForm";

let RiParamsCriteria = angular.module('riParametersCriteria', [
    'ui.router','dx','ngSanitize','app.common',
    reassigneeFindForm.name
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