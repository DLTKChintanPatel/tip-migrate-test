// LINT_TAG 17AD184788E2EB33C06E40A660A2670B03900CFA39AAF5C7B364ADD808B7C520
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeTypeActivationComponent from './fmeTypeActivation.component';
import fmeTypeActivationService from './fmeTypeActivation.svc';

let fmeTypeActivation = angular.module('fmeTypeActivation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetypeactivation', {
                "url":      '/fmetypeactivation',
                "template": '<fmetypeactivation></fmetypeactivation>'
            });
    })
    .directive('fmetypeactivation', fmeTypeActivationComponent)
    .factory('fmeTypeActivationService', fmeTypeActivationService.factory);

export default fmeTypeActivation;