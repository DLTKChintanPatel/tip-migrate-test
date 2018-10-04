// LINT_TAG 25F868798C3D2B4DFA380FB2A93FF9E53E9AF3195439F0F00AA2F10F5A5E5229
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
