// LINT_TAG 2406C76EBF942FF1AEEE5CB5909513F11BFB0F087446D6976F16084061CFE932
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableElementTransactionsComponent from './traceableElementTransactions.component.js';
import traceableElementTransactionsDomain from './traceableElementTransactions.domain.js';
import traceableElementTransactionsService from './traceableElementTransactions.svc.js';
import 'angular-ui-sortable';
//import traceableElementTransactionsQuery from './traceableElementTransactionsQuery/traceableElementTransactionsQuery.js';
import traceableElementTransactionsList from './traceableElementTransactionsList/traceableElementTransactionsList.js';
import traceableElementTransactionsFormView from './traceableElementTransactionsFormView/traceableElementTransactionsFormView.js';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';



let traceableElementTransactions = angular.module( 'app.traceableelementtransactions', [
    'ui.router',
    'ui.bootstrap',
    traceableElementTransactionsList.name,
    //traceableElementTransactionsQuery.name,
    traceableElementTransactionsFormView.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableelementtransactions', {
                "abstract": true,
                "url":      '/traceableelementtransactions',
                "template": '<traceableelementtransactions></traceableelementtransactions>'
            } );
    } )
    .directive( 'traceableelementtransactions', traceableElementTransactionsComponent )
    .factory( 'traceableelementtransactionsdomain', traceableElementTransactionsDomain.factory )
    .factory( 'traceableelementtransactionsservice', traceableElementTransactionsService.factory );
export default traceableElementTransactions;
