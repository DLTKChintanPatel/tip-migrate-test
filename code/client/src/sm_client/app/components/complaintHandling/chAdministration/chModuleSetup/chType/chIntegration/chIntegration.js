// LINT_TAG 6A5D34019479EED8A8C95AC92E77CF2A8845DC5E5ADA0D27A7B44B620688EFF6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chIntegrationComponent from './chIntegration.component';
import chIntegrationService from './chIntegration.svc';

let chIntegration = angular.module('chIntegration', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chintegration', {
                url: '/chintegration',
                template: '<chintegration></chintegration>'
            });
    })
    .directive('chintegration', chIntegrationComponent)
    .factory('chIntegrationService', chIntegrationService.factory);

export default chIntegration;