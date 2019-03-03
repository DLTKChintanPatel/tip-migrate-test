// LINT_TAG 8CB80456D5B613B8C82E9D0224FAF8381A08E70E21E7395C752383F90366AC64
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
