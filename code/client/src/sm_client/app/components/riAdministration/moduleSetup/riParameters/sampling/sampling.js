// LINT_TAG D0F1CB8FFB65B0E04FCBB46402DAF34F361EF1893C57796C1A59B7C2F1667948
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import samplingComponent from './sampling.component';
import samplingService from './sampling.svc';

let RiParamsSampling = angular.module('riParametersSampling', [
	'ui.router','dx','ngSanitize','app.common'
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