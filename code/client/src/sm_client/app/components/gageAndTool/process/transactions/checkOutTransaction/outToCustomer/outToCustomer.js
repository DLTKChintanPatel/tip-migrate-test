// LINT_TAG 76BA1D640AB1C4A2B177DD9A85BBBB7BBC87C98AD2CFC8C48F859F7EC22B5CEF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import outToCustomerComponent from './outToCustomer.component';
import outToCustomerService from './outToCustomer.svc';
import customerFindForm from '../../../../../common/customerFindForm/customerFindForm';
import contractFindForm from '../../../../../common/contractFindForm/contractFindForm';
import programFindForm from '../../../../../common/programFindForm/programFindForm';

let outToCustomer = angular.module('outtocustomer', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    customerFindForm.name,
    contractFindForm.name,
    programFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckouttransaction.outtocustomer', {
                "url":      '/outtocustomer',
                "template": '<outtocustomer></outtocustomer>'
            });
    })
    .directive('outtocustomer', outToCustomerComponent)
    .factory('gtOutByEmployeeService', outToCustomerService.factory);

export default outToCustomer;
