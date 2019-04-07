// LINT_TAG 1D8CBFACCE9566D02FBF1A6CF688156727922EA464E84DB5B356D11C91528209
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcmTransactionOutService from './tcmTransactionOut.svc';
import tcmTransactionOutDomain from './tcmTransactionOut.domain';
import tcmTransactionOutComponent from './tcmTransactionOut.component';

let tcmTransactionOut = angular.module('tcmTransactionOut', [
    'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tcmtransactionout', {
                url: '/tcmtransactionout',
                template: '<tcmtransactionout></tcmtransactionout>'
            });
    })
    .directive('tcmtransactionout', tcmTransactionOutComponent)
    .factory('tcmTransactionOutService', tcmTransactionOutService.factory)
    .factory('tcmTransactionOutDomain', tcmTransactionOutDomain.factory);

    tcmTransactionOutDomain

export default tcmTransactionOut;
