// LINT_TAG 118FEDB1A64D6A220E0653F76F89A4274C84F7BDBE83FCC57E91684FBC191514
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableElementTransactionsQueryComponent from './traceableElementTransactionsQuery.component';
import traceableElementTransactionsQueryService from './traceableElementTransactionsQuery.svc';

let traceableelementtransactionsquery = angular.module( 'traceableelementtransactionsquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableelementtransactions.traceableelementtransactionsquery', {
                "url":      '/traceableelementtransactionsquery',
                "template": '<traceableelementtransactionsquery></traceableelementtransactionsquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive( 'traceableelementtransactionsquery', traceableElementTransactionsQueryComponent )
    .factory( 'traceableElementTransactionsQueryService', traceableElementTransactionsQueryService.factory );
export default traceableelementtransactionsquery;
