// LINT_TAG 38E2CFFC1A2B0FD5AEE840C4EAE7076908AB4E3FBA10CFE5B190E75062A45254
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import subscriptionIdentifierListComponent from './subscriptionIdentifierList.component';
import subscriptionIdentifierListService from './subscriptionIdentifierList.svc';

let subscriptionIdentifierList = angular.module('subscriptionIdentifierList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.subscriptionidentifier.subscriptionidentifierlist', {
                url: '/subscriptionidentifierlist',
                template: '<subscriptionidentifierlist></subscriptionidentifierlist>'
            });
    })
    .directive('subscriptionidentifierlist', subscriptionIdentifierListComponent)
    .factory('subscriptionIdentifierListService', subscriptionIdentifierListService.factory);

export default subscriptionIdentifierList;
