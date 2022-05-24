'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import inventoryStatusListComponent from './inventoryStatusList.component'
import inventoryStatusListService from './inventoryStatusList.svc'

let inventoryStatusList = angular.module('inventoryStatusList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.inventorystatus.inventorystatuslist', {
            url: '/inventorystatuslist',
            template: '<inventorystatuslist></inventorystatuslist>'
        });
})
.directive('inventorystatuslist', inventoryStatusListComponent)
.factory('inventoryStatusListService', inventoryStatusListService.factory);

export default inventoryStatusList;