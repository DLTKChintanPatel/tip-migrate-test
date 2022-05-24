// LINT_TAG 5FC971DD51C268240396A2264E2880773ED8154F622CFDC17AC377AFA5F4F1E0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import woQueryComponent from './woQuery.component';
import woQueryService from './woQuery.svc';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import ContractFindForm from '../../../common/contractFindForm/contractFindForm';
import ProjectFindForm from '../../../common/projectFindForm/projectFindForm';
import ProductGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';
import RouteCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let woQuery = angular.module('woQuery', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    'workorderfindform',
    'partnumberfindform',
    'contractfindform',
    'projectfindform',
    'productgroupfindform',
    'customerfindform',
    'routecodefindform',
    'loginidfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.woquery', {
                "url":      '/woquery',
                "template": '<woquery></woquery>',
                "params":   {
                    "accessType": null,
                    "module":     null
                }
            });
    })
    .directive('woquery', woQueryComponent)
    .factory('woQueryService', woQueryService.factory);

export default woQuery;