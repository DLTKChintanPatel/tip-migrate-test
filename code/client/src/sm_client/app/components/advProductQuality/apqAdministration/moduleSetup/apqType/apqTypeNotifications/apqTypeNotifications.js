// LINT_TAG 858BB3607ED50AD6D3D4D3EDB12F59B7C7AB532DDF4A3212B6919586BF4E0181
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import apqTypeNotificationsComponent from './apqTypeNotifications.component';
import apqTypeNotificationsService from './apqTypeNotifications.svc';
import apqNotification from './apqNotification/apqNotification';
import apqEscalation from './apqEscalation/apqEscalation';

let apqTypeNotifications = angular.module('apqTypeNotifications', [
    'ui.router',
    'ui.bootstrap',
    apqNotification.name,
    apqEscalation.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtypenotifications', {
                "url":      '/apqtypenotifications',
                "abstract": true,
                "template": '<apqtypenotifications></apqtypenotifications>'
            });
    })
    .directive('apqtypenotifications', apqTypeNotificationsComponent)
    .factory('apqTypeNotificationsService', apqTypeNotificationsService.factory);

export default apqTypeNotifications;