// LINT_TAG 7C34847EE5B947640EC72DB428EFD82358BAB20FF61A1A1062DA00BD93016A99
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetTransactionFormViewComponent from './assetTransactionFormView.component';
import assetTransactionFormViewService from './assetTransactionFormView.svc';
import customerFindForm from '../../../common/customerFindForm/customerFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let assetTransactionFormView = angular.module('assetTransactionFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    customerFindForm.name, infoDrilldownForm.name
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
