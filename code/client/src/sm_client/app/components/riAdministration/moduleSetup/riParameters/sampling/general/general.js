// LINT_TAG DFCDC66CFDC3B400F0B74E64F60FE425DE6899414D7C788790CF90331F6B994F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import generalComponent from './general.component';
import generalService from './general.svc';

let RiParamsGeneral = angular.module('riParametersGeneralSampling', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.sampling.general', {
                url: '/general',
                template: '<riparametersgeneralsampling></riparametersgeneralsampling>'
            });
    })
.directive('riparametersgeneralsampling', generalComponent)
.factory('generalService', generalService.factory);

export default RiParamsGeneral;