// LINT_TAG 1D8CBFACCE9566D02FBF1A6CF688156727922EA464E84DB5B356D11C91528209
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import inventoryMasterListService from './inventoryMasterList.svc';
import inventoryMasterListComponent from './inventoryMasterList.component';
import queryBuilder from './../../../common/queryBuilder/queryBuilder';
import conditionalFormatting from './../../../common/conditionFormat/conditionFormat';

let inventoryMasterList = angular.module('inventoryMasterList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid' , queryBuilder.name, conditionalFormatting.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.inventorymaster.inventorymasterlist', {
                url: '/inventorymasterlist',
                template: '<inventorymasterlist></inventorymasterlist>',
                params: {data: null}
            });
    })
    .directive('inventorymasterlist', inventoryMasterListComponent)
    .factory('inventoryMasterListService', inventoryMasterListService.factory);

export default inventoryMasterList;
