// LINT_TAG 2D2DBE59F150A08EA1203C1E25A6DF5B515DB3194148E9F0456D5FE8B6B7B2F
'use strict';

import 'angular-ui';
import 'angular-sanitize';
import 'angular-ui-router';
import 'angular-ui-sortable';
import angular from 'angular';
import inTransactionComponent from './inTransaction.component';
import inTransactionService from './inTransaction.svc';

let inTransaction = angular.module('inTransaction', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.consumabletransaction.intransaction', {
                "abstract": false,
                "url":      '/intransaction',
                "template": '<intransaction></intransaction>'
            });
    })
    .directive('intransaction', inTransactionComponent)
    .factory('inTransactionService', inTransactionService.factory);

export default inTransaction;
