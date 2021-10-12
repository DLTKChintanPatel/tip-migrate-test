// LINT_TAG E4C0B782499F588ADDCB4BC5F940F7DBF5DF3912F0FE3D16BFAFDC76576125A6
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import consumableItemListComponent from './consumableItemList.component';
import consumableItemListService from './consumableItemList.svc';

let consumableItemList = angular.module('consumableItemList', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.consumableitem.consumableitemlist', {
                "url":      '/consumableitemlist',
                "template": '<consumableitemlist></consumableitemlist>'
            });
    })
    .directive('consumableitemlist', consumableItemListComponent)
    .factory('consumableItemListService', consumableItemListService.factory);

export default consumableItemList;