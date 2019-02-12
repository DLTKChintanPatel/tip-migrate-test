// LINT_TAG 2FF5E21AD81F50BF5CFB8D8E8B34FF93FC8082BB686169AD30CB1A723BD7FB5E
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
