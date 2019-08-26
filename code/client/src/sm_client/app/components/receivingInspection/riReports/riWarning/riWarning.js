// LINT_TAG 1B4C7108AAB25096F03BC3C5E0611B639A4972903F288687F8358BBE2ABD17F0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import riWarningComponent from './riWarning.component';
import RiWarningDomain from './riWarning.domain';
import RiWarningService from './riWarning.svc';

import riWarningSchedule from './riWarningSchedule/riWarningSchedule';
import riWarningRecipient from './riWarningRecipient/riWarningRecipient';

let riWarning = angular.module('app.riwarning', [
    'ui.router',
    'ui.bootstrap',
    riWarningSchedule.name,
    riWarningRecipient.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.riwarning', {
                "abstract": false,
                "url":      '/riwarning',
                "template": '<riwarning></riwarning>'
            });
    })
    .directive('riwarning', riWarningComponent)
    .factory('riWarningDomain', RiWarningDomain.factory)
    .factory('riWarningService', RiWarningService.factory);

export default riWarning;