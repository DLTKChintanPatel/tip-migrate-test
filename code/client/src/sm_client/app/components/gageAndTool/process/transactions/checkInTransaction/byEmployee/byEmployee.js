// LINT_TAG C2CB8363BB6624A28DDB215B4BA758641473D36A2E532DA5FB1B8E7DDC025BB5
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
