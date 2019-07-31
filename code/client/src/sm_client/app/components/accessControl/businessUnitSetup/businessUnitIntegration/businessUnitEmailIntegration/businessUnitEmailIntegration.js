// LINT_TAG 60EB1C47CAB5950F589DEC6170FD2A923D5BA919C6102F6999122A644E913ECD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import businessUnitEmailIntegrationComponent from './businessUnitEmailIntegration.component';
import businessUnitEmailIntegrationService from './businessUnitEmailIntegration.svc';
import emailIntegrationEventViewer from './emailIntegrationEventViewer/emailIntegrationEventViewer';
import emailIntegrationEscalation from './emailIntegrationEscalation/emailIntegrationEscalation';
import emailIntegrationSmtpConfig from './emailIntegrationSmtpConfig/emailIntegrationSmtpConfig';

let businessUnitEmailIntegration = angular.module('businessUnitEmailIntegration', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable', 'loginidfindform', 'skilllevelfindform',
    emailIntegrationEventViewer.name,
    emailIntegrationEscalation.name,
    emailIntegrationSmtpConfig.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitemailintegration', {
                "url":      '/businessunitemailintegration',
                "abstract": false,
                "template": '<businessunitemailintegration></businessunitemailintegration>'
            });
    })
    .directive('businessunitemailintegration', businessUnitEmailIntegrationComponent)
    .factory('businessUnitEmailIntegrationService', businessUnitEmailIntegrationService.factory);

export default businessUnitEmailIntegration;