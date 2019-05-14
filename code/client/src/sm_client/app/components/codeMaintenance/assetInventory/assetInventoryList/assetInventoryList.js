// LINT_TAG 242EB773F3876F42F7697A2843B67B416B5CE720B0FDA6616CA6DA1D8E133B17
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetInventoryListComponent from './assetInventoryList.component';
import assetInventoryListService from './assetInventoryList.svc';

let assetInventoryList = angular.module('assetInventoryList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetinventory.assetinventorylist', {
                "url":      '/assetinventorylist',
                "template": '<assetinventorylist></assetinventorylist>'
            });
    })
    .directive('assetinventorylist', assetInventoryListComponent)
    .factory('assetInventoryListService', assetInventoryListService.factory);

export default assetInventoryList;
