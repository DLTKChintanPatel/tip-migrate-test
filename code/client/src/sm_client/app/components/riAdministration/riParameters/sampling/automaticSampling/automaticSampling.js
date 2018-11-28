// LINT_TAG 21C6AC28B20404B4B64B7727AA988E31E42FB6E7C79D5CFAFB4924A89F854F32
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import automaticSamplingComponent from './automaticSampling.component';
import automaticSamplingService from './automaticSampling.svc';

let RiParamsAutomaticSampling = angular.module('riParametersAutomaticSampling', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.sampling.automatic', {
                url: '/automaticsampling',
                template: '<riparametersautomaticsampling></riparametersautomaticsampling>'
            });
    })
.directive('riparametersautomaticsampling', automaticSamplingComponent)
.factory('automaticSamplingService', automaticSamplingService.factory);

export default RiParamsAutomaticSampling;