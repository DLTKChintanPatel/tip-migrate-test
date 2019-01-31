// LINT_TAG CD6929B7934A51EE8732A874B4D9D273B2E8257592B64B1A82FA49B7BFDED29E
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