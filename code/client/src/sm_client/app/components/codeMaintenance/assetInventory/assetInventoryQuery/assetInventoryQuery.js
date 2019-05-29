// LINT_TAG F8D8C6558D3E92F62802EC84ED5874E56F105741C2F490073D590AB7B4ABC5B0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetInventoryQueryComponent from './assetInventoryQuery.component';
import assetInventoryQueryService from './assetInventoryQuery.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import stockRoomFindForm from '../../../common/stockRoomFindForm/stockRoomFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import supplierFindForm from '../../../common/supplierFindForm/supplierFindForm';

let assetInventoryQuery = angular.module('assetInventoryQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindForm.name,
    stockRoomFindForm.name,
    assetNumberFindForm.name,
    supplierFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetinventory.assetinventoryquery', {
                "url":      '/assetinventoryquery',
                "template": '<assetinventoryquery></assetinventoryquery>'
            });
    })
    .directive('assetinventoryquery', assetInventoryQueryComponent)
    .factory('assetinventoryqueryService', assetInventoryQueryService.factory);

export default assetInventoryQuery;
