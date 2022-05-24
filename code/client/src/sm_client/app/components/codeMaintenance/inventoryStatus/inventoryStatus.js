'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import inventoryStatusComponent from './inventoryStatus.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import  inventoryStatusService from  './inventoryStatus.svc';
import inventoryStatusDomain from  './inventoryStatus.domain';
import inventoryStatusList from './inventoryStatusList/inventoryStatusList';
import inventoryStatusFormView from './inventoryStatusFormView/inventoryStatusForrmView';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let inventoryStatus = angular.module('inventoryStatus', [
    'ui.router',
    'ui.bootstrap',
    inventoryStatusList.name,
    inventoryStatusFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.inventorystatus', {
                abstract: true,
                url: '/inventorystatus',
                template: '<inventorystatus></inventorystatus>'
            });
    })
.directive('inventorystatus', inventoryStatusComponent)
.factory('inventoryStatusService', inventoryStatusService.factory)
.factory('inventoryStatusDomain', inventoryStatusDomain.factory);
export default inventoryStatus;