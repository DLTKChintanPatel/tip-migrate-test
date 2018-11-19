// LINT_TAG 2BDFAAAAACA905FCB71EA50A92E768ED5E39D24DE5F7CDA8FB66828DF89614B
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