// LINT_TAG 3012C34615C80C06EF97C9CC94DE3436C436958D4C00C18A2524BFDEF6DAE0C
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