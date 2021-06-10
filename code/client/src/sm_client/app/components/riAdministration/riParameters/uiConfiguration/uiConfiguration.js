// LINT_TAG 85D3111BFE87714F5D8FBF410ADF51DD0671A5B6F347AB64AF4C5086F7F6037D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigurationComponent from './uiConfiguration.component';
import identificationTab from './riSetupUiConfigIdentification/riSetupUiConfigIdentification';
import nonTraceableResultTab from './riSetupUiConfigNonTraceableResult/riSetupUiConfigNonTraceableResult';
import traceableResultTab from './riSetupUiConfigTraceableResult/riSetupUiConfigTraceableResult';
let RiParamsUiConfiguration = angular.module('riParametersUiConfiguration', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    identificationTab.name, nonTraceableResultTab.name,
    traceableResultTab.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.uiconfiguration', {
                "abstract": true,
                "url":      '/uiconfiguration',
                "template": '<riparametersuiconfiguration></riparametersuiconfiguration>'
            });
    })
    .directive('riparametersuiconfiguration', uiConfigurationComponent);

export default RiParamsUiConfiguration;