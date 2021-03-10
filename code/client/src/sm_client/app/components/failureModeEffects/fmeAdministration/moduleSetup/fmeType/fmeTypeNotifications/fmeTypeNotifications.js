// LINT_TAG AF27992AD51001AEFDD0643E81AFAAF987F4A9684071AD733B749F7F96CD4F37
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import fmeTypeNotificationsComponent from './fmeTypeNotifications.component';
import fmeTypeNotificationsService from './fmeTypeNotifications.svc';
import fmeNotification from './fmeNotification/fmeNotification';
import fmeEscalation from './fmeEscalation/fmeEscalation';

let fmeTypeNotifications = angular.module('fmeTypeNotifications', [
    'ui.router',
    'ui.bootstrap',
    fmeNotification.name,
    fmeEscalation.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetypenotifications', {
                "url":      '/fmetypenotifications',
                "abstract": true,
                "template": '<fmetypenotifications></fmetypenotifications>'
            });
    })
    .directive('fmetypenotifications', fmeTypeNotificationsComponent)
    .factory('fmeTypeNotificationsService', fmeTypeNotificationsService.factory);

export default fmeTypeNotifications;