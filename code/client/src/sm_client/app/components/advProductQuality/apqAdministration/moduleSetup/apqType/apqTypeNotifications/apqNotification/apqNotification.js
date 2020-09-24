// LINT_TAG 370285536034CB80E06639A5FFA63993B2C8E1A25E7C5201F456C17A716FC1B8
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import apqNotificationComponent from './apqNotification.component';
import apqNotificationService from './apqNotification.svc';

let apqNotification = angular.module('apqNotification', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtypenotifications.apqnotification', {
                "url":      '/apqnotification',
                "template": '<apqnotification></apqnotification>'
            });
    })
    .directive('apqnotification', apqNotificationComponent)
    .factory('apqNotificationService', apqNotificationService.factory);

export default apqNotification;