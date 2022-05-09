// LINT_TAG B56F235FF61F8FAE639431C7BF61D469526C045F23A80B57AEFCA1CF776A9627
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import subscriptionIdentifierComponent from './subscriptionIdentifier.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
