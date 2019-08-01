// LINT_TAG AA5CAC712F7EAE9CFC6FDBEE35EAE5A17086135F8ABBC9ADB9A597099416F37E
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