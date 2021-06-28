// LINT_TAG 296C8BA2D38EAE7E655A2FDEC394C3CCE9D1C113D337BB4CCDC12B1F83DBE071
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import rskTypeNotificationsComponent from './rskTypeNotifications.component';
import rskTypeNotificationsService from './rskTypeNotifications.svc';
import rskNotification from './rskNotification/rskNotification';
import rskEscalation from './rskEscalation/rskEscalation';

let rskTypeNotifications = angular.module('rskTypeNotififications', [
    'ui.router',
    'ui.bootstrap',
    rskNotification.name,
    rskEscalation.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypenotifications', {
                "url":      '/rsktypenotifications',
                "abstract": true,
                "template": '<rsktypenotifications></rsktypenotifications>'
            });
    })
    .directive('rsktypenotifications', rskTypeNotificationsComponent)
    .factory('rskTypeNotificationsService', rskTypeNotificationsService.factory);

export default rskTypeNotifications;