// LINT_TAG 8A0DC2E1ED656054BD98A205BF3DA10013825AE4D8049778126293AA797FF64A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import businessUnitModuleIntegrationComponent from './businessUnitModuleIntegration.component';
import businessUnitModuleIntegrationService from './businessUnitModuleIntegration.svc';

let businessUnitModuleIntegration = angular.module('businessUnitModuleIntegration', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable', 'loginidfindform', 'skilllevelfindform'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitmoduleintegration', {
                "url":      '/businessunitmoduleintegration',
                "abstract": false,
                "template": '<businessunitmoduleintegration></businessunitmoduleintegration>'
            });
    })
    .directive('businessunitmoduleintegration', businessUnitModuleIntegrationComponent)
    .factory('businessUnitModuleIntegrationService', businessUnitModuleIntegrationService.factory);

export default businessUnitModuleIntegration;