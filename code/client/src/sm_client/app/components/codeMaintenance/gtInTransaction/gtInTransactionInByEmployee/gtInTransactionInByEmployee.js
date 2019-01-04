// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtInTransactionInByEmployeeComponent from './gtInTransactionInByEmployee.component';
import gtInTransactionInByEmployeeService from './gtInTransactionInByEmployee.svc';

let gtInTransactionInByEmployee = angular.module('gtInTransactionInByEmployee', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtintransaction.gtintransactioninbyemployee', {
                url: '/gtintransactioninbyemployee',
                template: '<gtintransactioninbyemployee></gtintransactioninbyemployee>'
            });
    })
.directive('gtintransactioninbyemployee', gtInTransactionInByEmployeeComponent)
.factory('gtInTransactionInByEmployeeService', gtInTransactionInByEmployeeService.factory);

export default gtInTransactionInByEmployee;