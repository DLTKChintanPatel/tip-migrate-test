// LINT_TAG 4E8E24AF0A3382DA9FA2596738F3538763F8FC28EEE3808FF910243FB5C55CB4
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import notificationComponent from './notification.component';
import notificationService from './notification.svc';

let notification = angular.module('notification', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsknotififications.notification', {
                "url":      '/notification',
                "template": '<notification></notification>'
            });
    })
    .directive('notification', notificationComponent)
    .factory('notificationService', notificationService.factory);
export default notification;