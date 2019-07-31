// LINT_TAG 59CEA1662C0520EADF89B12B6A2E6EA802CDE232523DA91B2F25BD3DFCEDDD38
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
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitemailintegration.emailintegrationeventviewer', {
                "url":      '/emailintegrationeventviewer',
                "abstract": false,
                "template": '<emailintegrationeventviewer></emailintegrationeventviewer>'
            });
    })
    .directive('emailintegrationeventviewer', emailIntegrationEventViewerComponent)
    .factory('emailIntegrationEventViewerService', emailIntegrationEventViewerService.factory);

export default emailIntegrationEventViewer;