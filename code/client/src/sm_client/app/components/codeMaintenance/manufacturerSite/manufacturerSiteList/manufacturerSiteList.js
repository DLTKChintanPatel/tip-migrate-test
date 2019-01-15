// LINT_TAG DDB37E2C1AECD1EA20DC49EE348FF8A0C0DA6E75441CCD1F7F8AA4F5DC2429BD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import manufacturerSiteListComponent from './manufacturerSiteList.component';
import manufacturerSiteListService from './manufacturerSiteList.svc';

let manufacturerSiteList = angular.module('manufacturerSiteList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.manufacturersite.manufacturersitelist', {
                url: '/manufacturersitelist',
                template: '<manufacturersitelist></manufacturersitelist>'
            });
    })
    .directive('manufacturersitelist', manufacturerSiteListComponent)
    .factory('manufacturerSiteListService', manufacturerSiteListService.factory);

export default manufacturerSiteList;
