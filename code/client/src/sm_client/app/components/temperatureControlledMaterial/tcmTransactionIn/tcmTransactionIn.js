// LINT_TAG 54A69936280B95F06535FDDEA8EAEB455B96EE47ADD750CBC49E66489EE4107C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcmTransactionInService from './tcmTransactionIn.svc';
import tcmTransactionInDomain from './tcmTransactionIn.domain';
import tcmTransactionInComponent from './tcmTransactionIn.component';

let tcmTransactionIn = angular.module('tcmTransactionIn', [
    'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tcmtransactionin', {
                url: '/tcmtransactionin',
                template: '<tcmtransactionin></tcmtransactionin>'
            });
    })
    .directive('tcmtransactionin', tcmTransactionInComponent)
    .factory('tcmTransactionInService', tcmTransactionInService.factory)
    .factory('tcmTransactionInDomain', tcmTransactionInDomain.factory);

    tcmTransactionInDomain

export default tcmTransactionIn;
