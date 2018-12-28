// LINT_TAG A7B42AEC85CC6DC23479CCEBD3593B67D564B9666550834DA948279C08D50992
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
            .state('app.codemaintenance.assetinventory.assetinventorylist', {
                url: '/assetinventorylist',
                template: '<assetinventorylist></assetinventorylist>'
            });
    })
.directive('assetinventorylist', assetInventoryListComponent)
.factory('assetInventoryListService', assetInventoryListService.factory);

export default assetInventoryList;
