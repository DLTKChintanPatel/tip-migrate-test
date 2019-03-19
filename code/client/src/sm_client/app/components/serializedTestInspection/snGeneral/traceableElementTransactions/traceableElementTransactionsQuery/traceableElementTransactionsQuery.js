// LINT_TAG ECD9E49A851931D93CDF45C1D4DAED8E23C30E1A0CBADE97CA0C48D82EF5BD7F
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
