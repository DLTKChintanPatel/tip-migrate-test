// LINT_TAG 1C17952442A69C120C26E0FC33E5362E92BD8691BABC997DFA89DA3FBFC15DD1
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
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitemailintegration', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationeventviewer');
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration', {
                "url":      '/businessunitemailintegration',
                "abstract": false,
                "template": '<businessunitemailintegration></businessunitemailintegration>'
            });
    })
    .directive('businessunitemailintegration', businessUnitEmailIntegrationComponent)
    .factory( 'businessUnitEmailIntegrationDomain', businessUnitEmailIntegrationDomain.factory )
    .factory('businessUnitEmailIntegrationService', businessUnitEmailIntegrationService.factory);

export default businessUnitEmailIntegration;
