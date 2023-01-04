// LINT_TAG 1223C4529DC7E770914DECB7BF4C55C2D9F74C42211E46A37DBB075D455CC590
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeTypeValidationComponent from './fmeTypeValidation.component';
import fmeTypeValidationService from './fmeTypeValidation.svc';

let fmeTypeValidation = angular.module('fmeTypeValidation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetypevalidation', {
                "url":      '/fmetypevalidation',
                "template": '<fmetypevalidation></fmetypevalidation>'
            });
    })
    .directive('fmetypevalidation', fmeTypeValidationComponent)
    .factory('fmeTypeValidationService', fmeTypeValidationService.factory);

export default fmeTypeValidation;