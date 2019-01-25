// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetTransactionQueryComponent from './assetTransactionQuery.component';
import assetTransactionQueryService from './assetTransactionQuery.svc';
import assetNumberFindFormModule  from '../../../common/assetNumberFindForm/assetNumberFindForm';
import toolTypeFindFormModule from '../../../common/toolTypeFindForm/toolTypeFindForm';
import projectFindFormModule from '../../../common/projectFindForm/projectFindForm';
import stockRoomLocFindFormModule from '../../../common/stockRoomLocFindForm/stockRoomLocFindForm';
import loginIdFindFormModule from '../../../common/locationFindForm/locationFindForm';
import contractFindFormModule from '../../../common/contractFindForm/contractFindForm';
import factoryFindFormModule from '../../../common/factoryFindForm/factoryFindForm';
import workCenterFindFormModule from '../../../common/workCenterFindForm/workCenterFindForm';
import locationFindFormModule from '../../../common/locationFindForm/locationFindForm';
import supplierFindFormModule from '../../../common/supplierFindForm/supplierFindForm';
import programFindFormModule from '../../../common/programFindForm/programFindForm';
import customerFindFormModule from '../../../common/customerFindForm/customerFindForm';
import stockRoomFindFormModule from '../../../common/stockRoomFindForm/stockRoomFindForm';

let assetTransactionQuery = angular.module('assetTransactionQuery', [
    'ui.router','dx','ngSanitize','app.common', 'grid',assetNumberFindFormModule.name,
    toolTypeFindFormModule.name,loginIdFindFormModule.name,stockRoomLocFindFormModule.name,projectFindFormModule.name,
    contractFindFormModule.name,factoryFindFormModule.name,workCenterFindFormModule.name,
    locationFindFormModule.name,supplierFindFormModule.name,programFindFormModule.name,customerFindFormModule.name,
    stockRoomFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assettransaction.assettransactionquery', {
                url: '/assettransactionquery',
                template: '<assettransactionquery></assettransactionquery>'
            });
    })
.directive('assettransactionquery', assetTransactionQueryComponent)
.factory('assettransactionqueryService', assetTransactionQueryService.factory);

export default assetTransactionQuery;