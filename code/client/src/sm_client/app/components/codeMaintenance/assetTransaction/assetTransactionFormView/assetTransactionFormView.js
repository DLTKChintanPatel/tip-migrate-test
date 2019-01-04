// LINT_TAG 202ADC1354F69592A1B90EDD2D7BCE221299EB3FEDD8A94628AD90A2419491D1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetTransactionFormViewComponent from './assetTransactionFormView.component';
import assetTransactionFormViewService from './assetTransactionFormView.svc';


let assetTransactionFormView = angular.module('assetTransactionFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assettransaction.assettransactionformview', {
                url: '/assettransactionformview',
                template: '<assettransactionformview></assettransactionformview>'
            });
    })
.directive('assettransactionformview', assetTransactionFormViewComponent)
.factory('assetTransactionFormViewService', assetTransactionFormViewService.factory);

export default assetTransactionFormView;
