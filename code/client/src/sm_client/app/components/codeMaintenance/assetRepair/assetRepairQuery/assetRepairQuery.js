// LINT_TAG 1F0BFE25E6F753002F4D93A2A07369A81180B7EE6A790863621CDA86E56E6AA5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetRepairQueryComponent from './assetRepairQuery.component';
import assetRepairQueryService from './assetRepairQuery.svc';
import loginIdFindFormModule from '../../../common/loginIdFindForm/loginIdFindForm';
import workOrderFindFormModule from '../../../common/workOrderFindForm/workOrderFindForm';
import caCategoryFindFormModule from '../../../common/caCategoryFindForm/caCategoryFindForm';
import poNumberFindFormModule from '../../../common/poNumberFindForm/poNumberFindForm';
import assetNumberFindFormModule from '../../../common/assetNumberFindForm/assetNumberFindForm';
let assetRepairQuery = angular.module('assetRepairQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindFormModule.name, workOrderFindFormModule.name, caCategoryFindFormModule.name, poNumberFindFormModule.name, assetNumberFindFormModule.name

])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetrepair.assetrepairquery', {
                "url":      '/assetrepairquery',
                "template": '<assetrepairquery></assetrepairquery>'
            });
    })
    .directive('assetrepairquery', assetRepairQueryComponent)
    .factory('assetrepairqueryService', assetRepairQueryService.factory);

export default assetRepairQuery;
