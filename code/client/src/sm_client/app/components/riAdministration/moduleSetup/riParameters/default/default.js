// LINT_TAG 79E53547A4F8F005BCC1225171D840C2EE65DE694E23A6CF8DEA446954118635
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