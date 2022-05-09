// LINT_TAG 4A6BF929B5505FB09CAA1C9872CC770BC05DF426D7E67296B972F6F53E2BF0D8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import subscriptionIdentifierQueryComponent from './subscriptionIdentifierQuery.component';
import subscriptionIdentifierQueryService from './subscriptionIdentifierQuery.svc';

let subscriptionIdentifierQuery = angular.module('subscriptionIdentifierQuery', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.subscriptionidentifier.subscriptionidentifierquery', {
                url: '/subscriptionidentifierquery',
                template: '<subscriptionidentifierquery></subscriptionidentifierquery>',
                params: {
                    accessType: null
                },
            });
    })
    .directive('subscriptionidentifierquery', subscriptionIdentifierQueryComponent)
    .factory('subscriptionIdentifierQueryService', subscriptionIdentifierQueryService.factory);

export default subscriptionIdentifierQuery;
