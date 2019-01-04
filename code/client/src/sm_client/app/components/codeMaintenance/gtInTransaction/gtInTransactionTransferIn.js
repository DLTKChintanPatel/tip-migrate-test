// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtInTransactionTransferInComponent from './gtInTransactionTransferIn.component';
import gtInTransactionTransferInService from './gtInTransactionTransferIn.svc';

let gtInTransactionTransferIn = angular.module('gtInTransactionTransferIn', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtintransaction.gtintransactiontransferin', {
                url: '/gtintransactiontransferin',
                template: '<gtintransactiontransferin></gtintransactiontransferin>'
            });
    })
.directive('gtintransactiontransferin', gtInTransactionTransferInComponent)
.factory('gtInTransactionTransferInService', gtInTransactionTransferInService.factory);

export default gtInTransactionTransferIn;