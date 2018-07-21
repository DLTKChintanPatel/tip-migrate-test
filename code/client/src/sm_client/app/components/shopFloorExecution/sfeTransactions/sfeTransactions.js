'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeTransactionsComponent from './sfeTransactions.component';
import sfeTransactionsService from './sfeTransactions.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let sfeTransactions = angular.module('sfetransactions', [
	'ui.router','dx','ngSanitize','app.common','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfetransactions', {
                url: '/sfetransactions',
                template: '<sfetransactions></sfetransactions>'
            });
    })
.directive('sfetransactions', sfeTransactionsComponent)
.factory('sfeTransactionsService', sfeTransactionsService.factory);

export default sfeTransactions;