// LINT_TAG 5B64D10C1008BE164F2616CADD969163D6F1DF78EF2EFCFD07FEB0922FBA71FB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import environmentComponent from './environment.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import environmentQuery from './environmentQuery/environmentQuery';
import environmentList from './environmentList/environmentList';
import environmentFormView from './environmentFormView/environmentFormView';
import environmentService from './environment.svc';
import environmentDomain from './environment.domain';

import 'angular-ui-sortable';
let environment = angular.module('environment', [
        'ui.router',
        'ui.bootstrap',
        environmentQuery.name,
        environmentList.name,
        environmentFormView.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.environment', {
                abstract: true,
                url: '/environment',
                template: '<environment></environment>'
            });
    })
    .directive('environment', environmentComponent)
    .factory('environmentDomain', environmentDomain.factory)
    .factory('environmentService', environmentService.factory)
export default environment;
