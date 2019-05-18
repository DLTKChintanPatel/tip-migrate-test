// LINT_TAG 5F359BF46125F6454D009FF8A8E0B776571E9A1B349F7845DE112EF196ABD5E6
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
