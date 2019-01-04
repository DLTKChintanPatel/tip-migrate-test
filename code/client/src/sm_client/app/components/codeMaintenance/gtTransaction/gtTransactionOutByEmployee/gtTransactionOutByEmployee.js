// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtTransactionOutByEmployeeComponent from './gtTransactionOutByEmployee.component';
import gtTransactionOutByEmployeeService from './gtTransactionOutByEmployee.svc';

let gtTransactionOutByEmployee = angular.module('gtTransactionOutByEmployee', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gttransaction.gttransactionoutbyemployee', {
                url: '/gttransactionoutbyemployee',
                template: '<gttransactionoutbyemployee></gttransactionoutbyemployee>'
            });
    })
.directive('gttransactionoutbyemployee', gtTransactionOutByEmployeeComponent)
.factory('gtTransactionOutByEmployeeService', gtTransactionOutByEmployeeService.factory);

export default gtTransactionOutByEmployee;