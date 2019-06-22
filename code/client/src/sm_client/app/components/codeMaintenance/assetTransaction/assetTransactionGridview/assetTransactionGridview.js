// LINT_TAG 4DD34ADA462CEAEAB0A03BD6E62089B5419CE6BF929B2C23CB4DF901220FE784
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetTransactionGridViewComponent from './assetTransactionGridView.component';
import assetTransactionGridViewService from './assetTransactionGridview.svc';
import queryBuilder from "../../../common/queryBuilder/queryBuilder";

let assetTransactionGridView = angular.module('assetTransactionGridView', [
	'ui.router','dx','ngSanitize','app.common', 'grid', queryBuilder.name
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