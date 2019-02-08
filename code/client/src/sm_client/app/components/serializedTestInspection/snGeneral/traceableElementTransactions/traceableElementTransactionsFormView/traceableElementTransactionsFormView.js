// LINT_TAG ECD9E49A851931D93CDF45C1D4DAED8E23C30E1A0CBADE97CA0C48D82EF5BD7F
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
