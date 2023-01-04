// LINT_TAG 7B5DDDB2735A5492F1882692FFC98A3C0E7F047587F47D155A059DF17304EBE0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmIntegrationComponent from './cmIntegration.component';
import cmIntegrationService from './cmIntegration.svc';
import cmIntegrationIntegration from './cmIntegrationIntegration/cmIntegrationIntegration';
import cmModuleIntegration from './cmModuleIntegration/cmModuleIntegration';

let cmIntegration = angular.module('cmIntegration', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    cmIntegrationIntegration.name,
    cmModuleIntegration.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmtype.cmintegration', {
                "url":      '/cmintegration',
                "abstract": true,
                "template": '<cmintegration></cmintegration>'
            });
    })
    .directive('cmintegration', cmIntegrationComponent)
    .factory('cmIntegrationService', cmIntegrationService.factory);

export default cmIntegration;
