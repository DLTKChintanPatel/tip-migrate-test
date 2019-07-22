// LINT_TAG 2EDD2C75F262A23F02D451DA30CEF6539050058B520DC0FD20DAD0DB2BB31A68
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