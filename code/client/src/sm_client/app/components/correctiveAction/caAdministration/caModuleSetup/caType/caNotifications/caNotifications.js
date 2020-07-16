// LINT_TAG 232B31EA196CF02582F9483E5089EE73AF83562378853D8427B2D42BAD5F6CD8
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import caNotificationsComponent from './caNotifications.component';
import caNotificationsService from './caNotifications.svc';
import notification from './notification/notification';
import escalation from './escalation/escalation';

let caNotifications = angular.module('canotifications', [
    'ui.router',
    'ui.bootstrap',
    notification.name,
    escalation.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.canotifications', {
                "url":      '/canotifications',
                "abstract": true,
                "template": '<canotifications></canotifications>'
            });
    })
    .directive('canotifications', caNotificationsComponent)
    .factory('caNotificationsService', caNotificationsService.factory);

export default caNotifications;