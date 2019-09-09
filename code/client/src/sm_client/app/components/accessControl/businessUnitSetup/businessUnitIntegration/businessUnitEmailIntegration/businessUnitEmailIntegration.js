// LINT_TAG FEC569DFDFB913836D1C8827B8E9D72177F1F1362AAF5CCEF63A79D3776B0F3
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
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let businessUnitEmailIntegration = angular.module('businessUnitEmailIntegration', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable', 'loginidfindform', 'skilllevelfindform',
    emailIntegrationEventViewer.name,
    messageDialogBox.name,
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
