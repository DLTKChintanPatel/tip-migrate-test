// LINT_TAG 6989EAE10AB36C1D9FB2883AF8BDA73E442DB826AD312D57FD8FD29225FA4783
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmIntegrationIntegrationComponent from './cmIntegrationIntegration.component';
import cmIntegrationIntegrationService from './cmIntegrationIntegration.svc';

let cmIntegrationIntegration = angular.module('cmIntegrationIntegration', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmtype.cmintegration.cmintegrationintegration', {
                "url":      '/cmintegrationintegration',
                "template": '<cmintegrationintegration></cmintegrationintegration>'
            });
    })
    .directive('cmintegrationintegration', cmIntegrationIntegrationComponent)
    .factory('cmIntegrationIntegrationService', cmIntegrationIntegrationService.factory);

export default cmIntegrationIntegration;
