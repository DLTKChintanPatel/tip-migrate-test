// LINT_TAG 6091E9757132AF13E19362DEF049C771B3691F891BBB28E599B359A1C162980A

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
