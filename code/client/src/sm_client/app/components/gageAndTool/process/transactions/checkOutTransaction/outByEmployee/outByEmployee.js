// LINT_TAG 2DCDDEA4B66B1C94EE2915E6E8684AE01BCB4868148CC8194F5E3AFA9544206B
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
