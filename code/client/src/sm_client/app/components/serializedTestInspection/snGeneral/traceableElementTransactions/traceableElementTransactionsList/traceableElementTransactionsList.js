// LINT_TAG 1AAA306B5D34B4FCE9D426E36C12DBC71DFD60F7A3384588DF8BDB88D35F9695
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableElementTransactionsListComponent from './traceableElementTransactionsList.component';
import traceableElementTransactionsListService from './traceableElementTransactionsList.svc';

let traceableelementtransactionslist = angular.module( 'traceableelementtransactionslist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableelementtransactions.traceableelementtransactionslist', {
                //"abstract": true,
                "url":      '/traceableelementtransactionslist',
                "template": '<traceableelementtransactionslist></traceableelementtransactionslist>'
            } );
    } )
    .directive( 'traceableelementtransactionslist', traceableElementTransactionsListComponent )
    .factory( 'traceableElementTransactionsListService', traceableElementTransactionsListService.factory );
export default traceableelementtransactionslist;
