// LINT_TAG AD8BA83A8745289D034C477A5E3118AE16CB061F422C02C47D6ACD488388BD75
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
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationsmtpconfig', {
                "url":      '/emailintegrationsmtpconfig',
                "abstract": false,
                "template": '<emailintegrationsmtpconfig></emailintegrationsmtpconfig>'
            });
    })
    .directive('emailintegrationsmtpconfig', emailIntegrationSmtpConfigComponent)
    .factory('emailIntegrationSmtpConfigService', emailIntegrationSmtpConfigService.factory);

export default emailIntegrationSmtpConfig;