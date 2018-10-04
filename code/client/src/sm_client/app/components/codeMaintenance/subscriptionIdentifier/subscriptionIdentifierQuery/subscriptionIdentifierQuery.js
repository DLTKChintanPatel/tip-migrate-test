// LINT_TAG A6C0024518E1FD3D8CEEF7F369002D6CF07390704B8DF2A5D0D0442A474D5DCA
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
