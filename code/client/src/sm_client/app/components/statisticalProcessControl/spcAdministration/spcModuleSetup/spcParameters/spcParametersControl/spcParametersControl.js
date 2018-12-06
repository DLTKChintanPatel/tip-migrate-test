// LINT_TAG F3CCA824EF401193452594CC2CA564714D4748D07CE1EE940E67750495CD2648
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcParametersControlComponent from './spcParametersControl.component';
import spcParametersControlService from './spcParametersControl.svc';
import loginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';

let spcParametersControl = angular.module('app.statisticalprocesscontrol.spcparameters.spcparameterscontrol', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcparameters.spcparameterscontrol', {
                url: '/spcparameterscontrol',
                template: '<spcparameterscontrol></spcparameterscontrol>'
            });
    })
.directive('spcparameterscontrol', spcParametersControlComponent)
.factory('spcParametersControlService', spcParametersControlService.factory);

export default spcParametersControl;
