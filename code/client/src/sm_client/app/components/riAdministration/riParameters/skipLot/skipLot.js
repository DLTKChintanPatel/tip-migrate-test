// LINT_TAG AF94355505A9D55C5DD0140032467C4542A931A76B5A6203149748A56E2D0A86
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import skipLotComponent from './skipLot.component';
import skipLotService from './skipLot.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let RiParamsSkipLot = angular.module('riParametersSkipLot', [
    'ui.router','dx','ngSanitize','app.common',
    loginIdFindForm.name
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