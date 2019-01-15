// LINT_TAG 467C6EE6E620BAC7CBAEFCA5939986E0F0FEFC2EFAEB983E945AFD874FB6F90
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
