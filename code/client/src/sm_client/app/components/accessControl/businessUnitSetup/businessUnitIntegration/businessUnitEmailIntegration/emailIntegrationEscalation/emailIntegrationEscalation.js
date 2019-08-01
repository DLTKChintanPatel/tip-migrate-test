// LINT_TAG 98B8BEE8DE7F4D18041D8E8498654477D4253ED8D2639C6E2123701E2840EAD5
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