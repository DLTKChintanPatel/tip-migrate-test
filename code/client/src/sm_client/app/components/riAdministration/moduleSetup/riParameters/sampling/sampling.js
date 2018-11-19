// LINT_TAG 71321B3967D817A6E140A74B61448E58109437FE3977BB028D6D3924ABE0FC41
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import samplingComponent from './sampling.component';
import samplingService from './sampling.svc';
import generalSampling from './general/general';
import automaticSampling from './automaticSampling/automaticSampling';

let RiParamsSampling = angular.module('riParametersSampling', [
    'ui.router','dx','ngSanitize','app.common',
    generalSampling.name,
    automaticSampling.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.sampling', {
                url: '/sampling',
                template: '<riparameterssampling></riparameterssampling>'
            });
    })
.directive('riparameterssampling', samplingComponent)
.factory('samplingService', samplingService.factory);

export default RiParamsSampling;