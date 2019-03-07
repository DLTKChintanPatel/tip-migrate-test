// LINT_TAG 76BA1D640AB1C4A2B177DD9A85BBBB7BBC87C98AD2CFC8C48F859F7EC22B5CEF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import byEmployeeComponent from './byEmployee.component';
import byEmployeeService from './byEmployee.svc';
import stockRoomLocFindForm from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm';
import factoryFindForm from '../../../../../common/factoryFindForm/factoryFindForm';
let byEmployee = angular.module('transferinbyEmployee', [
        'ui.router', 'dx', 'ngSanitize', 'app.common',
        stockRoomLocFindForm.name,
        factoryFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckintransaction.transferinbyemployee', {
                url: '/transferinbyemployee',
                template: '<transferinbyemployee></transferinbyemployee>'
            });
    })
    .directive('transferinbyemployee', byEmployeeComponent)
    .factory('gtInByEmployeeService', byEmployeeService.factory);

export default byEmployee;
