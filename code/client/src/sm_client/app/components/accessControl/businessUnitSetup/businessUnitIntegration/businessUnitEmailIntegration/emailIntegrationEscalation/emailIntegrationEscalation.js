// LINT_TAG F494A5D7BB5D7D9A9B09D1A8289CE512AABBCF281C89B46F5D162CF553E7438D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import emailIntegrationEscalationComponent from './emailIntegrationEscalation.component';
import emailIntegrationEscalationService from './emailIntegrationEscalation.svc';

let emailIntegrationEscalation = angular.module('emailIntegrationEscalation', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable', 'loginidfindform', 'skilllevelfindform'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitemailintegration.emailintegrationescalation', {
                "url":      '/emailintegrationescalation',
                "abstract": false,
                "template": '<emailintegrationescalation></emailintegrationescalation>'
            });
    })
    .directive('emailintegrationescalation', emailIntegrationEscalationComponent)
    .factory('emailIntegrationEscalationService', emailIntegrationEscalationService.factory);

export default emailIntegrationEscalation;