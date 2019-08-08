// LINT_TAG 1D713F9A4628785D0119657B0B402D92242270005E3CC642A573C55B24072973
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import businessUnitEmailIntegrationComponent from './businessUnitEmailIntegration.component';
import businessUnitEmailIntegrationService from './businessUnitEmailIntegration.svc';
import businessUnitEmailIntegrationDomain from './businessUnitEmailIntegration.domain';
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
    .factory( 'businessUnitEmailIntegrationDomain', businessUnitEmailIntegrationDomain.factory )
    .factory('businessUnitEmailIntegrationService', businessUnitEmailIntegrationService.factory);

export default businessUnitEmailIntegration;
