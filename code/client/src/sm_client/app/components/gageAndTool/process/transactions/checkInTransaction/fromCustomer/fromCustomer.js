// LINT_TAG 4575C967069876419149850B3E78E9855F286EA4060FD1A40731614FD3B97DC8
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
