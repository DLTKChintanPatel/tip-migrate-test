// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetTransactionGridViewComponent from './assetTransactionGridView.component';
import assetTransactionGridViewService from './assetTransactionGridview.svc';

let assetTransactionGridView = angular.module('assetTransactionGridView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assettransaction.assettransactiongridview', {
                url: '/assettransactiongridview',
                template: '<assettransactiongridview></assettransactiongridview>'
            });
    })
.directive('assettransactiongridview', assetTransactionGridViewComponent)
.factory('assetTransactionGridViewService', assetTransactionGridViewService.factory);

export default assetTransactionGridView;