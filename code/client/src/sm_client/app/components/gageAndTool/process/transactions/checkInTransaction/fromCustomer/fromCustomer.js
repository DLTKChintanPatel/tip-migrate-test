// LINT_TAG 1CF2F0AE729436FC1EEE5A1A92E90E6914E9C2C5508769E67970B47E7B523FFC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import fromCustomerComponent from './fromCustomer.component';
import fromCustomerService from './fromCustomer.svc';

let fromCustomer = angular.module('transferinfromcustomer', [
        'ui.router', 'dx', 'ngSanitize', 'app.common'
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
