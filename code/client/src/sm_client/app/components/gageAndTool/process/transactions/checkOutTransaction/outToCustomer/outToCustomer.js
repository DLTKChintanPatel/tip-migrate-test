// LINT_TAG 687234216A107B12374A936EE1EC4A9790B3D4334052B5388CBD0C5F64147267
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
    .factory('gtOutToCustomerService', outToCustomerService.factory);

export default outToCustomer;
