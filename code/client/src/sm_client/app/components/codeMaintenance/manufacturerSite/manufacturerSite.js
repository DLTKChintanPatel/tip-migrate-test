// LINT_TAG C7E0865692A22FC62F45F04A7EAEAD372E1CE60D6B23E77CD099A87FF185A7E8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import manufacturerSiteComponent from './manufacturerSite.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
