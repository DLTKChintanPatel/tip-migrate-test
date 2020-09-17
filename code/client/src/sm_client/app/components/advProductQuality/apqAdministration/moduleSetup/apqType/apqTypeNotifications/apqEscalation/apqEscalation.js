// LINT_TAG BF151BA3223AFE49EE4F9BCA7BF328F8BF53B101128ADF6BEE65D1F04105516D
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqEscalationComponent from './apqEscalation.component';
import apqEscalationService from './apqEscalation.svc';

let apqEscalation = angular.module('apqEscalation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtypenotifications.apqescalation', {
                "url":      '/apqescalation',
                "template": '<apqescalation></apqescalation>'
            });
    })
    .directive('apqescalation', apqEscalationComponent)
    .factory('apqEscalationService', apqEscalationService.factory);

export default apqEscalation;