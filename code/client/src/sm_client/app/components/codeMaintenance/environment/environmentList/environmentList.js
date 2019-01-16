// LINT_TAG FBD7A611BB54816615A5F37B1A2FE503A1537FEEF9E4F730C0E5922BB41782ED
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
