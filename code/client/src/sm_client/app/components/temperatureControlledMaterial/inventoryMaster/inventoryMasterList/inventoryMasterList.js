// LINT_TAG E7B4E4254424E69E70CB13E2D3E1E13B14BC0A45B40CE10587B4F9264BD212DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import inventoryMasterListService from './inventoryMasterList.svc';
import inventoryMasterListComponent from './inventoryMasterList.component';
import queryBuilder from './../../../common/queryBuilder/queryBuilder';
import conditionalFormatting from './../../../common/conditionFormat/conditionFormat';

let inventoryMasterList = angular.module('inventoryMasterList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', queryBuilder.name, conditionalFormatting.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.inventorymaster.inventorymasterlist', {
                "url":      '/inventorymasterlist',
                "template": '<inventorymasterlist></inventorymasterlist>',
                "params":   { "data": null }
            });
    })
    .directive('inventorymasterlist', inventoryMasterListComponent)
    .factory('inventoryMasterListService', inventoryMasterListService.factory);

export default inventoryMasterList;
