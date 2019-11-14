// LINT_TAG 525947B043B5132127450385C0F9E8E44667ECE401D3B08CC9952A5560586703
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import byEmployeeComponent from './byEmployee.component';
import byEmployeeService from './byEmployee.svc';
import stockRoomLocFindForm from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm';
import assetCriticalityFindForm from '../../../../../common/assetCriticalityFindForm/assetCriticalityFindForm';
import factoryFindForm from '../../../../../common/factoryFindForm/factoryFindForm';
let byEmployee = angular.module('transferinbyEmployee', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    stockRoomLocFindForm.name,
    factoryFindForm.name,
    assetCriticalityFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckintransaction.transferinbyemployee', {
                "url":      '/transferinbyemployee',
                "template": '<transferinbyemployee></transferinbyemployee>'
            });
    })
    .directive('transferinbyemployee', byEmployeeComponent)
    .factory('gtInByEmployeeService', byEmployeeService.factory);

export default byEmployee;
