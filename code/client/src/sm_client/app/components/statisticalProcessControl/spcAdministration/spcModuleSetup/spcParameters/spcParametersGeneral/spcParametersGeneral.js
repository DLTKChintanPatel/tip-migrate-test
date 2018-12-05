// LINT_TAG F7795C9C300F5703A34FAA39BE0AEA9DFA270AF3352CF5D0AF1CE125995D00B7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcParametersGeneralComponent from './spcParametersGeneral.component';
import spcParametersGeneralService from './spcParametersGeneral.svc';

let spcParametersGeneral = angular.module('spcParametersGeneral', [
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
