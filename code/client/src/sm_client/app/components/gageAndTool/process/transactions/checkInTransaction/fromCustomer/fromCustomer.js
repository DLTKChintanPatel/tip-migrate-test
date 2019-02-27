// LINT_TAG 2DA5ECD31BE4A8B5DF8C394E490D7108D78ED5F7452B0065CDAC533B7730AEE9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import fromCustomerComponent from './fromCustomer.component';
import fromCustomerService from './fromCustomer.svc';
import customerFindForm from '../../../../../common/customerFindForm/customerFindForm';
import contractFindForm from '../../../../../common/contractFindForm/contractFindForm';
import stockRoomLocFindForm from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm';
let fromCustomer = angular.module('transferinfromcustomer', [
        'ui.router', 'dx', 'ngSanitize', 'app.common',
        customerFindForm.name,
        contractFindForm.name,
        stockRoomLocFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckintransaction.transferinfromcustomer', {
                url: '/transferinfromcustomer',
                template: '<transferinfromcustomer></transferinfromcustomer>'
            });
    })
    .directive('transferinfromcustomer', fromCustomerComponent)
    .factory('gtInFromCustomerService', fromCustomerService.factory);

export default fromCustomer;
