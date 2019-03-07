// LINT_TAG 2FFF4A890197FD6782A32E5F9EF9296F920AA5089C63071086EEA350AAE20EDB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import fromSupplierComponent from './fromSupplier.component';
import fromSupplierService from './fromSupplier.svc';
import stockRoomLocFindForm from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm';
let fromSupplier = angular.module('transactioninfromsupplier', [
        'ui.router', 'dx', 'ngSanitize', 'app.common',
        stockRoomLocFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckintransaction.transferinfromsupplier', {
                url: '/transactioninfromsupplier',
                template: '<transactioninfromsupplier></transactioninfromsupplier>'
            });
    })
    .directive('transactioninfromsupplier', fromSupplierComponent)
    .factory('gtInFromSupplierService', fromSupplierService.factory);

export default fromSupplier;
