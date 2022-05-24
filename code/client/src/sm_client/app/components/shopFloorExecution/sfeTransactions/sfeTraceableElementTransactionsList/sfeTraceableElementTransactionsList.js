// LINT_TAG E86C3E589EA0FE2C218EB73A4F81EB2B71FDA1C74CAA0CDBA141F293DABEC0C3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import traceableElementTransactionsListService from '../../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsList/traceableElementTransactionsList.svc';
// merged in from .component.js
import controller from '../../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsList/traceableElementTransactionsList.controller';
import template from '../../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsList/traceableElementTransactionsList.html-modified.js';


let traceableElementTransactionsListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let sfeTraceableElementTransactionsList = angular.module( 'sfetraceableelementtransactionslist', [
    'ui.router',
	'ui.bootstrap',
	'dx','ngSanitize','app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionslist', {
                //"abstract": true,
                "url":      '/sfetraceableelementtransactionslist',
                "template": '<sfetraceableelementtransactionslist></sfetraceableelementtransactionslist>'
            } );
    } )
    .directive( 'sfetraceableelementtransactionslist', traceableElementTransactionsListComponent )
    .factory( 'traceableElementTransactionsListService', traceableElementTransactionsListService.factory );
export default sfeTraceableElementTransactionsList;
