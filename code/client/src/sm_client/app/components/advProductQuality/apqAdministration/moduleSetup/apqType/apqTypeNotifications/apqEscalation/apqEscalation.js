// LINT_TAG 93B311F9C1CE5647AEF619D02A8BF1DE108EF23363D65558C53CCE463AA30D8A
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import apqEscalationComponent from './apqEscalation.component';
import apqEscalationService from './apqEscalation.svc';

let apqEscalation = angular.module('apqEscalation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtypenotifications.apqtypeescalation', {
                "url":      '/apqtypeescalation',
                "template": '<apqtypeescalation></apqtypeescalation>'
            });
    })
    .directive('apqtypeescalation', apqEscalationComponent)
    .factory('apqEscalationService', apqEscalationService.factory);

export default apqEscalation;