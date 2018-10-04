// LINT_TAG 4624AB9676E23FFF322B7CB0365122ACC7C8FC43F42F9ED8A0F79C74C9AD3AD8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
                template: '<subscriptionidentifierquery></subscriptionidentifierquery>'
            });
    })
    .directive('subscriptionidentifierquery', subscriptionIdentifierQueryComponent)
    .factory('subscriptionIdentifierQueryService', subscriptionIdentifierQueryService.factory);

export default subscriptionIdentifierQuery;
