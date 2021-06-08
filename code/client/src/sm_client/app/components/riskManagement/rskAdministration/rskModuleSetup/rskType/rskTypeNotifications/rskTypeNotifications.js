// LINT_TAG 232B31EA196CF02582F9483E5089EE73AF83562378853D8427B2D42BAD5F6CD8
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
            .state('app.rsktype.rsktypenotififications', {
                "url":      '/rsktypenotififications',
                "abstract": true,
                "template": '<rsktypenotififications></rsktypenotififications>'
            });
    })
    .directive('rsktypenotififications', rskTypeNotificationsComponent)
    .factory('rskTypeNotificationsService', rskTypeNotificationsService.factory);

export default rskTypeNotifications;