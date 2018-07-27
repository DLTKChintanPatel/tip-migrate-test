'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sfeWorkInstructionQueryComponent from './sfeWorkInstructionQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeWorkInstructionQueryService from './sfeWorkInstructionQuery.svc';

import  openWorkOrderFindForm  from '../../../common/workOrderFindForm/workOrderFindForm';
import  openPartNumberFindForm  from '../../../common/partNumberFindForm/partNumberFindForm';
import  openProjectFindForm  from '../../../common/projectFindForm/projectFindForm';
import  openContractFindForm  from '../../../common/contractFindForm/contractFindForm';
import  openProductGroupFindForm  from '../../../common/productGroupFindForm/productGroupFindForm';
import  openProductSubGroupFindForm  from '../../../common/productSubGroupFindForm/productSubGroupFindForm';
import  openCustomerFindForm  from '../../../common/customerFindForm/customerFindForm';
import  openRouteCodeFindForm  from '../../../common/routeCodeFindForm/routeCodeFindForm';
import  openNcNumberFindForm  from '../../../common/nonconformanceFindForm/nonconformanceFindForm';
import  openOperationFindForm  from '../../../common/operationFindForm/operationFindForm';
import  openWorkCenterFindForm  from '../../../common/workCenterFindForm/workCenterFindForm';
import  openDepartmentFindForm  from '../../../common/departmentFindForm/departmentFindForm';
import  openProcessFindForm  from '../../../common/processCodeFindForm/processCodeFindForm';

import 'angular-ui-sortable';

let sfeWorkInstructionQuery = angular.module('sfeworkinstructionquery', [
    'ui.router',
    'ui.bootstrap',
    openWorkOrderFindForm.name, openPartNumberFindForm.name, openProjectFindForm.name,
    openContractFindForm.name, openProductGroupFindForm.name, openProductSubGroupFindForm.name, 
    openCustomerFindForm.name, openRouteCodeFindForm.name, openNcNumberFindForm.name, openOperationFindForm.name,
    openWorkCenterFindForm.name, openDepartmentFindForm.name, openProcessFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionquery', {
                //abstract: true,
                url: '/sfeworkinstructionquery',
                template: '<sfeworkinstructionquery></sfeworkinstructionquery>'
            });
    })
.directive('sfeworkinstructionquery', sfeWorkInstructionQueryComponent)
.factory('sfeworkinstructionqueryservice', sfeWorkInstructionQueryService.factory);
export default sfeWorkInstructionQuery;