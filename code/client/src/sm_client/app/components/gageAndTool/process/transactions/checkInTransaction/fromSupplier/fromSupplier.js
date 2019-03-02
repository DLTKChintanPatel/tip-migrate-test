// LINT_TAG 2DA5ECD31BE4A8B5DF8C394E490D7108D78ED5F7452B0065CDAC533B7730AEE9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import fromSupplierComponent from './fromSupplier.component';
import fromSupplierService from './fromSupplier.svc';
import stockRoomLocFindForm from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm';
let fromSupplier = angular.module('transferinfromsupplier', [
        'ui.router', 'dx', 'ngSanitize', 'app.common',
        stockRoomLocFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckintransaction.transferinfromsupplier', {
                url: '/transferinfromsupplier',
                template: '<transferinfromsupplier></transferinfromsupplier>'
            });
    })
    .directive('transferinfromsupplier', fromSupplierComponent)
    .factory('gtInFromSupplierService', fromSupplierService.factory);

export default fromSupplier;
