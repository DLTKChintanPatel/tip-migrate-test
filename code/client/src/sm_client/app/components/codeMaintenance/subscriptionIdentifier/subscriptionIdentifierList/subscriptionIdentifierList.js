// LINT_TAG 58AD29BD07A27526C77C5C55D0DDCB072DC63A052A0670770D0B6184885A130E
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
