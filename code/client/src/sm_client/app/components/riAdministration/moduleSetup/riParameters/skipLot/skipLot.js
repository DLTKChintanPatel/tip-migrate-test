// LINT_TAG 1BC175175A43272FAF8465CA58EF149745477D369D035C5D1EFB274387BF2F13
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import skipLotComponent from './skipLot.component';
import skipLotService from './skipLot.svc';

let RiParamsSkipLot = angular.module('riParametersSkipLot', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.skiplot', {
                url: '/skiplot',
                template: '<riparametersskiplot></riparametersskiplot>'
            });
    })
.directive('riparametersskiplot', skipLotComponent)
.factory('skipLotService', skipLotService.factory);

export default RiParamsSkipLot;