// LINT_TAG 81DDFFB3354D70F725CB4FD01D356C7E200F9A5F2C8AD7BFCC68E0E484015A90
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