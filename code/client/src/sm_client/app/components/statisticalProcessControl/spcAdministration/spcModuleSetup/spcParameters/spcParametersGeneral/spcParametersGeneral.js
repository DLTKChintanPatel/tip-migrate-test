// LINT_TAG 908866CA884C24697D99FF422E2240BD70DCA78B775E221D28AA854E54FD4A37
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcParametersGeneralComponent from './spcParametersGeneral.component';
import spcParametersGeneralService from './spcParametersGeneral.svc';

let spcParametersGeneral = angular.module('app.statisticalprocesscontrol.spcparameters.spcparametersgeneral', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcparameters.spcparametersgeneral', {
                url: '/spcparametersgeneral',
                template: '<spcparametersgeneral></spcparametersgeneral>'
            });
    })
.directive('spcparametersgeneral', spcParametersGeneralComponent)
.factory('spcParametersGeneralService', spcParametersGeneralService.factory);

export default spcParametersGeneral;
