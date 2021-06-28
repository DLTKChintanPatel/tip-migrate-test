// LINT_TAG 613A6805AD166029AD1A810B41382871A96310AC6E77FEE65AE29CF5D7DF645E
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import rskNotificationComponent from './rskNotification.component';
import rskNotificationService from './rskNotification.svc';

let rskNotification = angular.module('rskNotification', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypenotifications.rsknotification', {
                "url":      '/rsknotification',
                "template": '<rsknotification></rsknotification>'
            });
    })
    .directive('rsknotification', rskNotificationComponent)
    .factory('rskNotificationService', rskNotificationService.factory);
export default rskNotification;