// LINT_TAG A74A54B45A8AE2F243BE2C1B20EB25B0958282DD45860F702BF3B0FC05621759
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import riWarningScheduleComponent from './riWarningSchedule.component';
import RiWarningScheduleService from './riWarningSchedule.svc';

let riWarningSchedule = angular.module('riwarningschedule', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.riwarning.riwarningschedule', {
                "abstract": false,
                "url":      '/riwarningschedule',
                "template": '<riwarningschedule></riwarningschedule>'
            });
    })
    .directive('riwarningschedule', riWarningScheduleComponent)
    .factory('riWarningScheduleService', RiWarningScheduleService.factory);

export default riWarningSchedule;