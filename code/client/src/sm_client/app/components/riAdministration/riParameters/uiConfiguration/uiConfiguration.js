// LINT_TAG AFAD1B20168EE0D1CB96AC6BCD0866F753629411E8234AED0966AE5774D2A64C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigurationComponent from './uiConfiguration.component';
import identificationTab from './riSetupUiConfigIdentification/riSetupUiConfigIdentification';
import nonTraceableResultTab from './riSetupUiConfigNonTraceableResult/riSetupUiConfigNonTraceableResult';
import traceableResultTab from './riSetupUiConfigTraceableResult/riSetupUiConfigTraceableResult';
import languageOptions from "../../../common/languageOptions/languageOptions";
let RiParamsUiConfiguration = angular.module('riParametersUiConfiguration', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    identificationTab.name, nonTraceableResultTab.name,
    traceableResultTab.name,
    languageOptions.name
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