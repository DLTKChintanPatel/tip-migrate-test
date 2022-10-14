// LINT_TAG D340D2DDF09BC2CE6956F8B067042AC177EA066238F6795EE6FF662F0DA67D8E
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
import * as dx from 'DevExpress/dist/js/dx.all';
import workOrderFindForm from './../../common/workOrderFindForm/workOrderFindForm';

let inventoryMaster = angular.module('app.inventorymaster', [
    'ui.router',
    'ui.bootstrap',
    'grid',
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
                'url':      '/inventorymaster',
                'template': '<inventorymaster></inventorymaster>'
            });
    })
    .directive('inventorymaster', inventoryMasterComponent)
    .factory('inventoryMasterDomain', inventoryMasterDomain.factory)
    .factory('inventoryMasterService', inventoryMasterService.factory);
export default inventoryMaster;
