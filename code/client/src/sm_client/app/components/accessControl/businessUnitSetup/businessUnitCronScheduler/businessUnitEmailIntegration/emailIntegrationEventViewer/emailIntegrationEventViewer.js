// LINT_TAG FBA107A02569B2A319D28B1DFE1D285A10C5B829BB6245C37C5567DA17C1ED65
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import emailIntegrationEventViewerComponent from './emailIntegrationEventViewer.component';
import emailIntegrationEventViewerService from './emailIntegrationEventViewer.svc';

let emailIntegrationEventViewer = angular.module('emailIntegrationEventViewer', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable', 'loginidfindform', 'skilllevelfindform'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationeventviewer', {
                "url":      '/emailintegrationeventviewer',
                "abstract": false,
                "template": '<emailintegrationeventviewer></emailintegrationeventviewer>'
            });
    })
    .directive('emailintegrationeventviewer', emailIntegrationEventViewerComponent)
    .factory('emailIntegrationEventViewerService', emailIntegrationEventViewerService.factory);

export default emailIntegrationEventViewer;