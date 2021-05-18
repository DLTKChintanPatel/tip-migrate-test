// LINT_TAG 232B31EA196CF02582F9483E5089EE73AF83562378853D8427B2D42BAD5F6CD8
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import rskNotificationsComponent from './rskNotifications.component';
import rskNotificationsService from './rskNotifications.svc';
import notification from './notification/notification';
import escalation from './escalation/escalation';

let rskNotifications = angular.module('rsknotififications', [
    'ui.router',
    'ui.bootstrap',
    notification.name,
    escalation.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsknotififications', {
                "url":      '/rsknotififications',
                "abstract": true,
                "template": '<rsknotififications></rsknotififications>'
            });
    })
    .directive('rsknotififications', rskNotificationsComponent)
    .factory('rskNotificationsService', rskNotificationsService.factory);

export default rskNotifications;