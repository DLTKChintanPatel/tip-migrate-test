// LINT_TAG 370285536034CB80E06639A5FFA63993B2C8E1A25E7C5201F456C17A716FC1B8
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import cmNotificationComponent from './cmNotification.component';
import cmNotificationService from './cmNotification.svc';

let cmNotification = angular.module('cmNotification', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cmtype.cmtypenotifications.cmnotification', {
                "url":      '/cmnotification',
                "template": '<cmnotification></cmnotification>'
            });
    })
    .directive('cmnotification', cmNotificationComponent)
    .factory('cmNotificationService', cmNotificationService.factory);

export default cmNotification;