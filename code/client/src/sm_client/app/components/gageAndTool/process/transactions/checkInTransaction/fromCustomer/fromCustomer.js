// LINT_TAG 2B5B038EA2A36EC35AA8B750505A492304C171C57C622B7670F3DDF298747450
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import fromCustomerComponent from './fromCustomer.component';
import fromCustomerService from './fromCustomer.svc';
import customerFindForm from '../../../../../common/customerFindForm/customerFindForm';
import contractFindForm from '../../../../../common/contractFindForm/contractFindForm';
import stockRoomLocFindForm from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm';
let fromCustomer = angular.module('transactioninfromcustomer', [
        'ui.router', 'dx', 'ngSanitize', 'app.common',
        customerFindForm.name,
        contractFindForm.name,
        stockRoomLocFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckintransaction.transferinfromcustomer', {
                url: '/transactioninfromcustomer',
                template: '<transactioninfromcustomer></transactioninfromcustomer>'
            });
    })
    .directive('transactioninfromcustomer', fromCustomerComponent)
    .factory('gtInFromCustomerService', fromCustomerService.factory);

export default fromCustomer;
