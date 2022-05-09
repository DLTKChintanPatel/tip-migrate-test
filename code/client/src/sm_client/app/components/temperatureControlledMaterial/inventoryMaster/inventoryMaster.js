// LINT_TAG C79D155A92155C4431342EB8C1F2780BD7652919CA7653511F267E02800F3D60
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import inventoryMasterList from './inventoryMasterList/inventoryMasterList';
import inventoryMasterDomain from './inventoryMaster.domain';
import inventoryMasterService from './inventoryMaster.svc';
import inventoryMasterComponent from './inventoryMaster.component';
import inventory from './inventory/inventory';
import messageDialogBox from './../../messageDialogBox/messageDialogBox';
import loginIdFindForm from './../../common/loginIdFindForm/loginIdFindForm';
import * as dx from 'devextreme/dist/js/dx.all';
import workOrderFindForm from './../../common/workOrderFindForm/workOrderFindForm';

let inventoryMaster = angular.module('app.inventorymaster', [
    'ui.router',
    'ui.bootstrap',
    inventoryMasterList.name,
    inventory.name,
    messageDialogBox.name,
    loginIdFindForm.name,
    workOrderFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.inventorymaster', {
                'abstract': true,
                'url': '/inventorymaster',
                'template': '<inventorymaster></inventorymaster>'
            });
    })
    .directive('inventorymaster', inventoryMasterComponent)
    .factory('inventoryMasterDomain', inventoryMasterDomain.factory)
    .factory('inventoryMasterService', inventoryMasterService.factory);
export default inventoryMaster;
