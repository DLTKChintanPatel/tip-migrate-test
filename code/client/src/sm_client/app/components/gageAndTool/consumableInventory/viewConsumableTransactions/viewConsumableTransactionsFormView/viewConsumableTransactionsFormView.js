// LINT_TAG 3AFDDB6D3622AB5A0D9CF5C175157206B52265229D54DECDB28C2D15664E676C
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import viewConsumableTransactionsFormViewComponent from './viewConsumableTransactionsFormView.component';
import viewConsumableTransactionsFormViewService from './viewConsumableTransactionsFormView.svc';

let viewConsumableTransactionsFormView = angular.module('viewConsumableTransactionsFormView', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.viewconsumabletransactions.viewconsumabletransactionsformview', {
                "url":      '/viewconsumabletransactionsformview',
                "template": '<viewconsumabletransactionsformview></viewconsumabletransactionsformview>'
            });
    })
    .directive('viewconsumabletransactionsformview', viewConsumableTransactionsFormViewComponent)
    .factory('viewConsumableTransactionsFormViewService', viewConsumableTransactionsFormViewService.factory);

export default viewConsumableTransactionsFormView;