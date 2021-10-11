// LINT_TAG 7B2BEB3EA0B09A744FB5E01E3A34705D65626A182FE1539C5A72249F396EE152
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
    .config(($stateProvider, $urlRouterProvider)=>{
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