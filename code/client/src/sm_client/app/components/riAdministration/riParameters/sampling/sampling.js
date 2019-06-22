// LINT_TAG 2FF3E1DEBD9BBA66C80DAA7156CE5C2E6874A03A7CCDAFF699E94900A60AC978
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