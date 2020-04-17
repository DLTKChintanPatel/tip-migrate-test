// LINT_TAG FDE5DD1B207519320F798B293108AD05DA44A31F611B56513AEF16B1F3A16088
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import emailIntegrationEscalationComponent from './emailIntegrationEscalation.component';
import emailIntegrationEscalationService from './emailIntegrationEscalation.svc';
import agentLog from './agentLog/agentLog';
import schedule from './schedule/schedule';

let emailIntegrationEscalation = angular.module('emailIntegrationEscalation', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable', 'loginidfindform', 'skilllevelfindform',
    agentLog.name,
    schedule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationescalation', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationescalation/agentlog');
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation', {
                "url":      '/emailintegrationescalation',
                // "abstract": false,
                "template": '<emailintegrationescalation></emailintegrationescalation>'
            });
    })
    .directive('emailintegrationescalation', emailIntegrationEscalationComponent)
    .factory('emailIntegrationEscalationService', emailIntegrationEscalationService.factory);

export default emailIntegrationEscalation;