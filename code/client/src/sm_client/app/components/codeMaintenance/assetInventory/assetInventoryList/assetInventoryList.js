// LINT_TAG 5460268DF3638483659A0820A1219FFBE141792B9CCFF7E59EAA66BB3D59D6FB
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
