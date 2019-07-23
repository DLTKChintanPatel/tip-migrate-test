// LINT_TAG 60C07C4C7B4AA23EEECB12CF289804EB81813E096DD3CF435CB999198DF86D99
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