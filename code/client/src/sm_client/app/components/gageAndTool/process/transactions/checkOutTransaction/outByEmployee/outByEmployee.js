// LINT_TAG 76BA1D640AB1C4A2B177DD9A85BBBB7BBC87C98AD2CFC8C48F859F7EC22B5CEF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import outByEmployeeComponent from './outByEmployee.component';
import outByEmployeeService from './outByEmployee.svc';
import locationFindForm from '../../../../../common/locationFindForm/locationFindForm';
import factoryFindForm from '../../../../../common/factoryFindForm/factoryFindForm';
import projectFindForm from '../../../../../common/projectFindForm/projectFindForm';
import contractFindForm from '../../../../../common/contractFindForm/contractFindForm';
import workOrderFindForm from '../../../../../common/workOrderFindForm/workOrderFindForm';
import programFindForm from '../../../../../common/programFindForm/programFindForm';
import workCenterFind from '../../../../../common/workCenterFind/workCenterFind';

let outByEmployee = angular.module('outbyemployee', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    locationFindForm.name,
    factoryFindForm.name,
    projectFindForm.name,
    contractFindForm.name,
    workOrderFindForm.name,
    programFindForm.name,
    workCenterFind.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckouttransaction.outbyemployee', {
                "url":      '/outbyemployee',
                "template": '<outbyemployee></outbyemployee>'
            });
    })
    .directive('outbyemployee', outByEmployeeComponent)
    .factory('gtOutByEmployeeService', outByEmployeeService.factory);

export default outByEmployee;
