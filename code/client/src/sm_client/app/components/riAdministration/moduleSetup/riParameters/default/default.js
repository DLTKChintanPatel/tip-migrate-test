// LINT_TAG 10FFFE0AD46A1E246698F5769849B467DED2BBDD8D039CD8C132964A24DAD9AA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import defaultComponent from './default.component';
import defaultService from './default.svc';

let RiParamsDefault = angular.module('riParametersDefault', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.default', {
                url: '/default',
                template: '<riparametersdefault></riparametersdefault>'
            });
    })
.directive('riparametersdefault', defaultComponent)
.factory('defaultService', defaultService.factory);

export default RiParamsDefault;