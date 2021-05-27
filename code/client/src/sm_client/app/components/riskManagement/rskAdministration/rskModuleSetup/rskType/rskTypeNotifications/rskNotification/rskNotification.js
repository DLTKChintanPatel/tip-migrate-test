// LINT_TAG 4E8E24AF0A3382DA9FA2596738F3538763F8FC28EEE3808FF910243FB5C55CB4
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
            .state('app.rsktype.rsktypenotififications.rsknotification', {
                "url":      '/rsknotification',
                "template": '<rsknotification></rsknotification>'
            });
    })
    .directive('rsknotification', rskNotificationComponent)
    .factory('rskNotificationService', rskNotificationService.factory);
export default rskNotification;