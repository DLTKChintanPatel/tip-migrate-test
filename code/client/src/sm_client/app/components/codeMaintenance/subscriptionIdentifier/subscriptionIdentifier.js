// LINT_TAG EFC7DF01AA08CA776A656CE15E7F5AB3C448113E365C16847BCAD69016184E93
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import subscriptionIdentifierComponent from './subscriptionIdentifier.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import subscriptionIdentifierQuery from './subscriptionIdentifierQuery/subscriptionIdentifierQuery';
import subscriptionIdentifierList from './subscriptionIdentifierList/subscriptionIdentifierList';
import subscriptionIdentifierFormView from './subscriptionIdentifierFormView/subscriptionIdentifierFormView';
import subscriptionIdentifierService from './subscriptionIdentifier.svc';
import subscriptionIdentifierDomain from './subscriptionIdentifier.domain';

import 'angular-ui-sortable';

let subscriptionIdentifier = angular.module('subscriptionIdentifier', [
        'ui.router',
        'ui.bootstrap',
        subscriptionIdentifierQuery.name,
        subscriptionIdentifierList.name,
        subscriptionIdentifierFormView.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.subscriptionidentifier', {
                abstract: true,
                url: '/subscriptionidentifier',
                template: '<subscriptionidentifier></subscriptionidentifier>'
            });
    })
    .directive('subscriptionidentifier', subscriptionIdentifierComponent)
    .factory('subscriptionIdentifierDomain', subscriptionIdentifierDomain.factory)
    .factory('subscriptionIdentifierService', subscriptionIdentifierService.factory)
export default subscriptionIdentifier;
