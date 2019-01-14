// LINT_TAG 9119096AE0F908C1AA83E965331C73A31D7CBB752799A6D73CF627C9454590A1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import environmentListComponent from './environmentList.component';
import environmentListService from './environmentList.svc';

let environmentList = angular.module('environmentList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.environment.environmentlist', {
                url: '/environmentlist',
                template: '<environmentlist></environmentlist>'
            });
    })
    .directive('environmentlist', environmentListComponent)
    .factory('environmentListService', environmentListService.factory);

export default environmentList;
