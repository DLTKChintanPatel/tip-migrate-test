// LINT_TAG 123933AF59D0D88E5E8B0A9B071B7E7EE3EF26ECF068D5BA6B123EAD93F7E454
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';

import traceableElementTransactionsFormViewService from '../../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsFormView/traceableElementTransactionsFormView.svc';

// merged in from .component.js
import controller from '../../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsFormView/traceableElementTransactionsFormView.controller';
import template from '../../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsFormView/traceableElementTransactionsFormView.html-modified.js';

let traceableElementTransactionsFormViewComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let sfeTraceableElementTransactionsFormView = angular.module( 'sfetraceableelementtransactionsformview', [
    'ui.router',
    'ui.bootstrap','dx','ngSanitize','app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionsformview', {
                //"abstract": true,
                "url":      '/sfetraceableelementtransactionsformview',
                "template": '<sfetraceableelementtransactionsformview></sfetraceableelementtransactionsformview>',
                "params":   {
                    "ncsn": null
                }
            } );
    } )
    .directive( 'sfetraceableelementtransactionsformview', traceableElementTransactionsFormViewComponent )
    .factory( 'traceableElementTransactionsFormViewService', traceableElementTransactionsFormViewService.factory );

export default sfeTraceableElementTransactionsFormView;
