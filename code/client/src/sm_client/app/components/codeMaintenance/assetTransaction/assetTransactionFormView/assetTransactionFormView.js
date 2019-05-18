// LINT_TAG 6F6313495AC0E3173CCC3056AE45A67BDD79704D92071422A49A00E0892F0B10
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
