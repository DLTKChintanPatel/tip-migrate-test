// LINT_TAG BEE7742FFC88D34BD6908179E4871D01135B058C56D2CEC10ABBC73356FE17ED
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
