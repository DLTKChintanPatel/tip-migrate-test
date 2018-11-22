// LINT_TAG 3234879C9A577A8273C63DCD764DADED0DB86D20B7C67E00BAFB076E32C880F0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import generalComponent from './general.component';
import generalService from './general.svc';

let RiParamsGeneral = angular.module('riParametersGeneralSampling', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.sampling.general', {
                url: '/general',
                template: '<riparametersgeneralsampling></riparametersgeneralsampling>'
            });
    })
.directive('riparametersgeneralsampling', generalComponent)
.factory('generalService', generalService.factory);

export default RiParamsGeneral;