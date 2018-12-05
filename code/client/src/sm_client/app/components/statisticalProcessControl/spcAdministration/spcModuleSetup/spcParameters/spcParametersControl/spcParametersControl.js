// LINT_TAG 38DFBB67A0BA19739BD59A66104A6F5606EAC3A1917132D4094D79010981FCD4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcParametersControlComponent from './spcParametersControl.component';
import spcParametersControlService from './spcParametersControl.svc';
import loginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';

let spcParametersControl = angular.module('spcParametersControl', [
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
