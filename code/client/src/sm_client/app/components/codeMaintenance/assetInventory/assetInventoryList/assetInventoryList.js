// LINT_TAG D032F87F332387CC72F198612B05A4306380BCCD1453F3F85DA693D261F4B003
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetInventoryListComponent from './assetInventoryList.component';
import assetInventoryListService from './assetInventoryList.svc';

let assetInventoryList = angular.module('assetInventoryList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetinventory.assetinventorylist', {
                url: '/assetinventorylist',
                template: '<assetinventorylist></assetinventorylist>'
            });
    })
.directive('assetinventorylist', assetInventoryListComponent)
.factory('assetInventoryListService', assetInventoryListService.factory);

export default assetInventoryList;
