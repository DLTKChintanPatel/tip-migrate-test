// LINT_TAG 858BB3607ED50AD6D3D4D3EDB12F59B7C7AB532DDF4A3212B6919586BF4E0181
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import cmTypeNotificationsComponent from './cmTypeNotifications.component';
import cmTypeNotificationsService from './cmTypeNotifications.svc';
import cmNotification from './cmNotification/cmNotification';
import cmEscalation from './cmEscalation/cmEscalation';

let cmTypeNotifications = angular.module('cmTypeNotifications', [
    'ui.router',
    'ui.bootstrap',
    cmNotification.name,
    cmEscalation.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cmtype.cmtypenotifications', {
                "url":      '/cmtypenotifications',
                "abstract": true,
                "template": '<cmtypenotifications></cmtypenotifications>'
            });
    })
    .directive('cmtypenotifications', cmTypeNotificationsComponent)
    .factory('cmTypeNotificationsService', cmTypeNotificationsService.factory);

export default cmTypeNotifications;