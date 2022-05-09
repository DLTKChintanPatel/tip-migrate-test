// LINT_TAG 18ECF3EAA198D2034F37BDA414D420B482387BE9EE16D37AF273C3393014F6A
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeTypeIntegrationComponent from './fmeTypeIntegration.component';
import fmeTypeIntegrationService from './fmeTypeIntegration.svc';

let fmeTypeIntegration = angular.module('fmeTypeIntegration', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetypeintegration', {
                "url":      '/fmetypeintegration',
                "template": '<fmetypeintegration></fmetypeintegration>'
            });
    })
    .directive('fmetypeintegration', fmeTypeIntegrationComponent)
    .factory('fmeTypeIntegrationService', fmeTypeIntegrationService.factory);

export default fmeTypeIntegration;