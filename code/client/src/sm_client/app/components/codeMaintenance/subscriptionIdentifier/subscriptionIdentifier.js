// LINT_TAG C9C1E6B9A392CEF878CC8A6B877763A3A0F909C0FE0D8FCB2F305225DDDE4EF1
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
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let subscriptionIdentifier = angular.module('subscriptionIdentifier', [
        'ui.router',
        'ui.bootstrap',
        subscriptionIdentifierQuery.name,
        subscriptionIdentifierList.name,
        subscriptionIdentifierFormView.name,
        messageDialogBox.name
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
