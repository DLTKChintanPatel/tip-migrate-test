// LINT_TAG E0BA376894C7D4EF4FC8A1C9BECA41D761EF02FA85DA0C17EFD1F090EF3267AC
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