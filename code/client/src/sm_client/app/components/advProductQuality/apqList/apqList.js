// LINT_TAG 4469085D2E934A5F16433E225602AF28FFD4B10AB36E0D0045EA19FA59CA787A

'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import apqListComponent from './apqList.component';
import apqListService from './apqList.svc';
import queryBuilder from '../../common/queryBuilder/queryBuilder';

let apqList = angular.module('apqlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.advproductquality.apqlist', {
                "url":      '/apqlist',
                "template": '<apqlist></apqlist>',
                "params":   {
                    "data": null
                }
            });
    })
    .directive('apqlist', apqListComponent)
    .factory('apqListService', apqListService.factory);

export default apqList;
