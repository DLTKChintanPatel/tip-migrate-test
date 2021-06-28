// LINT_TAG E673A317223A5DA42D070A20AE3C6888C66B5336532E31DFF3644F06F1240A5E
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import fmeNotificationComponent from './fmeNotification.component';
import fmeNotificationService from './fmeNotification.svc';

let fmeNotification = angular.module('fmeNotification', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetypenotifications.fmenotification', {
                "url":      '/fmenotification',
                "template": '<fmenotification></fmenotification>'
            });
    })
    .directive('fmenotification', fmeNotificationComponent)
    .factory('fmeNotificationService', fmeNotificationService.factory);

export default fmeNotification;