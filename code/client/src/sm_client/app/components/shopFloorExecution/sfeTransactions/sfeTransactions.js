// LINT_TAG E35A351942C16C83E332B42CD069C499CC7CECF93C7FC54410BC887AA4EF46B5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
// import sfeTransactionsComponent from './sfeTransactions.component';
// import sfeTransactionsService from './sfeTransactions.svc';
import sfeTraceableElementTransactionsList from './sfeTraceableElementTransactionsList/sfeTraceableElementTransactionsList';
import sfeTraceableElementTransactionsFormView from './sfeTraceableElementTransactionsFormView/sfeTraceableElementTransactionsFormView';
import traceableElementTransactionsDomain from '../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactions.domain';
import traceableElementTransactionsService from '../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactions.svc';
import 'angular-ui-sortable';
import template from './sfeTransactions.html-modified.js';
import controller from '../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsState.controller';


let sfeTransactionsComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let sfeTransactions = angular.module('sfetransactions', [
    'ui.router','dx','ngSanitize','app.common','infodrilldownform',
    sfeTraceableElementTransactionsList.name,
    sfeTraceableElementTransactionsFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfetransactions', {
                abstract: true,
                url: '/sfetransactions',
                template: '<sfetransactions></sfetransactions>'
            });
    })
.directive('sfetransactions', sfeTransactionsComponent)
.factory('traceableelementtransactionsservice', traceableElementTransactionsService.factory)
.factory('traceableelementtransactionsdomain', traceableElementTransactionsDomain.factory);

export default sfeTransactions;