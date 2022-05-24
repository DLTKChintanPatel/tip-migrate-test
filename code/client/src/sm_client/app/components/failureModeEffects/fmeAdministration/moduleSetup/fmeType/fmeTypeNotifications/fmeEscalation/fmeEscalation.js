// LINT_TAG 7FF189926373C7AEDDC7474184DA085FC9EF684D4A5C47BD22B9EB4934D2B0C
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeEscalationComponent from './fmeEscalation.component';
import fmeEscalationService from './fmeEscalation.svc';

let fmeEscalation = angular.module('fmeEscalation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetypenotifications.fmetypeescalation', {
                "url":      '/fmetypeescalation',
                "template": '<fmetypeescalation></fmetypeescalation>'
            });
    })
    .directive('fmetypeescalation', fmeEscalationComponent)
    .factory('fmeEscalationService', fmeEscalationService.factory);

export default fmeEscalation;