// LINT_TAG 312A3E4247C16E05A84AB7BF613592CAF97F5C5314F6E16D31D9F8F4366E4919
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableElementTransactionsFormViewComponent from './traceableElementTransactionsFormView.component';
import traceableElementTransactionsFormViewService from './traceableElementTransactionsFormView.svc';

let traceableelementtransactionsformview = angular.module( 'traceableelementtransactionsformview', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableelementtransactions.traceableelementtransactionsformview', {
                //"abstract": true,
                "url":      '/traceableelementtransactionsformview',
                "template": '<traceableelementtransactionsformview></traceableelementtransactionsformview>'
            } );
    } )
    .directive( 'traceableelementtransactionsformview', traceableElementTransactionsFormViewComponent )
    .factory( 'traceableElementTransactionsFormViewService', traceableElementTransactionsFormViewService.factory );
export default traceableelementtransactionsformview;
