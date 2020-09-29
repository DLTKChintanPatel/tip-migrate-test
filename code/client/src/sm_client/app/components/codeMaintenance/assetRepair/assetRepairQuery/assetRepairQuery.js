// LINT_TAG 47CABCB32353ADADFA93D59C9871D716E40F9F2B8CBDBC437EA2A4553A75C192
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetRepairQueryComponent from './assetRepairQuery.component';
import assetRepairQueryService from './assetRepairQuery.svc';
import loginIdFindFormModule from '../../../common/loginIdFindForm/loginIdFindForm';
import workOrderFindFormModule from '../../../common/workOrderFindForm/workOrderFindForm';
import categoryCodeFindFormModule from '../../../common/categoryCodeFindForm/categoryCodeFindForm';
import poNumberFindFormModule from '../../../common/poNumberFindForm/poNumberFindForm';
import assetNumberFindFormModule from '../../../common/assetNumberFindForm/assetNumberFindForm';
let assetRepairQuery = angular.module('assetRepairQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindFormModule.name, workOrderFindFormModule.name, categoryCodeFindFormModule.name, poNumberFindFormModule.name, assetNumberFindFormModule.name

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
