// LINT_TAG 39CE76802A95191E2474C02CB6B06AD1B1F3A62D1979EBEB694E2C25BA196165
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