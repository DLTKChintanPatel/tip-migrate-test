// LINT_TAG 202E0D208973378B73B312F8149AEF42718D7D796DC54A5ABC873910ED3133E9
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