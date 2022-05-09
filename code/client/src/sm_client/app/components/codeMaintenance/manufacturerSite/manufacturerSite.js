// LINT_TAG 3CF6EE88156C7D2357231A8FF73D6CC6469CDF7E9867E18A098AAD5413023F9A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import manufacturerSiteComponent from './manufacturerSite.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import manufacturerSiteQuery from './manufacturerSiteQuery/manufacturerSiteQuery';
import manufacturerSiteList from './manufacturerSiteList/manufacturerSiteList';
import manufacturerSiteFormView from './manufacturerSiteFormView/manufacturerSiteFormView';
import manufacturerSiteService from './manufacturerSite.svc';
import manufacturerSiteDomain from './manufacturerSite.domain';

import 'angular-ui-sortable';
let manufacturerSite = angular.module('manufacturerSite', [
        'ui.router',
        'ui.bootstrap',
        manufacturerSiteQuery.name,
        manufacturerSiteList.name,
        manufacturerSiteFormView.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.manufacturersite', {
                abstract: true,
                url: '/manufacturersite',
                template: '<manufacturersite></manufacturersite>'
            });
    })
    .directive('manufacturersite', manufacturerSiteComponent)
    .factory('manufacturerSiteDomain', manufacturerSiteDomain.factory)
    .factory('manufacturerSiteService', manufacturerSiteService.factory)
export default manufacturerSite;
