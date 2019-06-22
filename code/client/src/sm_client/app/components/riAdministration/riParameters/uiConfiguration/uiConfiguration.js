// LINT_TAG ADEA413DC76556D89E1A5960CB1D093C019F143E906AF2CB5C7C6CEE94D5D6B5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigurationComponent from './uiConfiguration.component';
import identificationTab from './riSetupUiConfigIdentification/riSetupUiConfigIdentification';
let RiParamsUiConfiguration = angular.module('riParametersUiConfiguration', [
    'ui.router','dx','ngSanitize','app.common',
    identificationTab.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.uiconfiguration', {
                abstract: true,
                url: '/uiconfiguration',
                template: '<riparametersuiconfiguration></riparametersuiconfiguration>'
            });
    })
.directive('riparametersuiconfiguration', uiConfigurationComponent);

export default RiParamsUiConfiguration;