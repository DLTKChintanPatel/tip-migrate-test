// LINT_TAG B8425A0F540023C30697C5F20278763EE066F1B639AA754E2FD4530DA0488AF1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import emailIntegrationSmtpConfigComponent from './emailIntegrationSmtpConfig.component';
import emailIntegrationSmtpConfigService from './emailIntegrationSmtpConfig.svc';

let emailIntegrationSmtpConfig = angular.module('emailIntegrationSmtpConfig', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable', 'loginidfindform', 'skilllevelfindform'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitemailintegration.emailintegrationsmtpconfig', {
                "url":      '/emailintegrationsmtpconfig',
                "abstract": false,
                "template": '<emailintegrationsmtpconfig></emailintegrationsmtpconfig>'
            });
    })
    .directive('emailintegrationsmtpconfig', emailIntegrationSmtpConfigComponent)
    .factory('emailIntegrationSmtpConfigService', emailIntegrationSmtpConfigService.factory);

export default emailIntegrationSmtpConfig;