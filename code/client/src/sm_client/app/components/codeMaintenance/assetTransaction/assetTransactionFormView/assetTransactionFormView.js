// LINT_TAG DA48802E69FA38554D5FE84E7E1A18FB81B7C50D62BA2B1997A10A12107B08AB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetTransactionFormViewComponent from './assetTransactionFormView.component';
import assetTransactionFormViewService from './assetTransactionFormView.svc';
import customerFindForm from '../../../common/customerFindForm/customerFindForm';

let assetTransactionFormView = angular.module('assetTransactionFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    customerFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assettransaction.assettransactionformview', {
                "url":      '/assettransactionformview',
                "template": '<assettransactionformview></assettransactionformview>'
            });
    })
    .directive('assettransactionformview', assetTransactionFormViewComponent)
    .factory('assetTransactionFormViewService', assetTransactionFormViewService.factory);

export default assetTransactionFormView;
