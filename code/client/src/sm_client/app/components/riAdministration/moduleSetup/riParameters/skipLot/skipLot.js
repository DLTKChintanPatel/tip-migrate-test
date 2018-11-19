// LINT_TAG BF3B4FBBE8D597906A5BF3946F29BEDD2CD97DF73D22735D224DAEA6DAC0B8B1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import skipLotComponent from './skipLot.component';
import skipLotService from './skipLot.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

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