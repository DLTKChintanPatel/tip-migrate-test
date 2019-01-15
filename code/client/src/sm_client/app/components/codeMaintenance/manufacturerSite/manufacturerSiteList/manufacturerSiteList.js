// LINT_TAG 4D0CAA7738D17AB46607C0E7E5118D006E27A6DB55D6080FE51D58B7441DC5DA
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
