// LINT_TAG 10FFFE0AD46A1E246698F5769849B467DED2BBDD8D039CD8C132964A24DAD9AA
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