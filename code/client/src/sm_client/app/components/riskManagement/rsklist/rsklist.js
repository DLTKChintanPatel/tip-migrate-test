'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import rskListComponent from './rskList.component';
import rskListService from './rskList.svc';
import queryBuilder from '../../common/queryBuilder/queryBuilder';

let rskList = angular.module('rsklist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.riskmanagement.rsklist', {
                "url":      '/rsklist',
                "template": '<rsklist></rsklist>',
                "params":   {
                    "data": null
                }
            });
    })
    .directive('rsklist', rskListComponent)
    .factory('rskListService', rskListService.factory);

export default rskList;
