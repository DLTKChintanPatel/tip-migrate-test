// LINT_TAG 6A303E5D21A95229828B3E4C6913649F3B21580A643D16D5730F3D11B2FF368B
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import apqTypeActivationComponent from './apqTypeActivation.component';
import apqTypeActivationService from './apqTypeActivation.svc';

let apqTypeActivation = angular.module('apqTypeActivation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtypeactivation', {
                "url":      '/apqtypeactivation',
                "template": '<apqtypeactivation></apqtypeactivation>'
            });
    })
    .directive('apqtypeactivation', apqTypeActivationComponent)
    .factory('apqTypeActivationService', apqTypeActivationService.factory);

export default apqTypeActivation;