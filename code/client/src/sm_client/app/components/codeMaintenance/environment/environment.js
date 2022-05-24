// LINT_TAG 14C29BD93033AA2E4A1303DB8E68EE0A7CD62351FBC2BFBCABDE5925E8DE86ED
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import environmentComponent from './environment.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
