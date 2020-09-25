// LINT_TAG 957EC457366E6BD204B3205A9046A6D7128BC8C28EF568EA9C0B0F82A00C8D98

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
                "url": '/apqlist',
                "template": '<apqlist></apqlist>',
                "params": {
                    "data": null
                }
            });
    })
    .directive('apqlist', apqListComponent)
    .factory('apqListService', apqListService.factory);

export default apqList;
