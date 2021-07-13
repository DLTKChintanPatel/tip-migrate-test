// LINT_TAG 1C9194FB5777A07FE6DB6B2DA79FE7E0905C1A810EE9350E32901D1D97A4D9A4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetInventoryQueryComponent from './assetInventoryQuery.component';
import assetInventoryQueryService from './assetInventoryQuery.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import stockRoomLocFindForm from '../../../common/stockRoomLocFindForm/stockRoomLocFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import supplierFindForm from '../../../common/supplierFindForm/supplierFindForm';

let assetInventoryQuery = angular.module('assetInventoryQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindForm.name,
    stockRoomLocFindForm.name,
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
