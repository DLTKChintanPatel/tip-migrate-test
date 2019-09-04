// LINT_TAG A8ED163B3724E68F6DF6C7B05843D46EDC1544DE7EF258DE5629CF35A9393B0C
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