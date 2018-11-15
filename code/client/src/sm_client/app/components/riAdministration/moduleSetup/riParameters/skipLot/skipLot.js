// LINT_TAG 10FFFE0AD46A1E246698F5769849B467DED2BBDD8D039CD8C132964A24DAD9AA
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