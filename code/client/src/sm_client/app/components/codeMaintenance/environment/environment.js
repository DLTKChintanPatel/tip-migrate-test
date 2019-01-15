// LINT_TAG 5C38AC5CD1C8EAAD58B9404F13E2A6BC76EF43C4FADEB5B34E5E09A497E210BF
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
