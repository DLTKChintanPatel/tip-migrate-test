// LINT_TAG 9D7307F10BE4029C52FA8935F8AB396E565D883BECFC859295AA02FE1C155C60
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import cmListComponent from './cmList.component';
import cmListService from './cmList.svc';
import queryBuilder from '../../common/queryBuilder/queryBuilder';

let cmList = angular.module('cmlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.changemanagement.cmlist', {
            "url":      '/cmlist',
            "template": '<cmlist></cmlist>',
            "params":   {
                "data": null
            }
        });
    })
    .directive('cmlist', cmListComponent)
    .factory('cmListService', cmListService.factory);

export default cmList;
