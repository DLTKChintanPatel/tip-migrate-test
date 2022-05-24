// LINT_TAG 4B1FEB28D314D6088720E6D20AFB36B577516AAA68DD3AAD991183BB898BF5D0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmModuleIntegrationComponent from './cmModuleIntegration.component';
import cmModuleIntegrationService from './cmModuleIntegration.svc';

let cmModuleIntegration = angular.module('cmModuleIntegration', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmtype.cmintegration.cmmoduleintegration', {
                "url":      '/cmmoduleintegration',
                "template": '<cmmoduleintegration></cmmoduleintegration>'
            });
    })
    .directive('cmmoduleintegration', cmModuleIntegrationComponent)
    .factory('cmModuleIntegrationService', cmModuleIntegrationService.factory);

export default cmModuleIntegration;
