// LINT_TAG 33D8FE3B77C99830F0AFF68FED62E1C732A01ED44115C71685168720F3D08CFF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionQueryComponent from './workInstructionQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import workInstructionQueryService from './workInstructionQuery.svc';

import  openWorkOrderFindForm  from '../../common/workOrderFindForm/workOrderFindForm';
import  openPartNumberFindForm  from '../../common/partNumberFindForm/partNumberFindForm';
import  openProjectFindForm  from '../../common/projectFindForm/projectFindForm';
import  openContractFindForm  from '../../common/contractFindForm/contractFindForm';
import  openProductGroupFindForm  from '../../common/productGroupFindForm/productGroupFindForm';
import  openProductSubGroupFindForm  from '../../common/productSubGroupFindForm/productSubGroupFindForm';
import  openCustomerFindForm  from '../../common/customerFindForm/customerFindForm';
import  openRouteCodeFindForm  from '../../common/routeCodeFindForm/routeCodeFindForm';
import  openNcNumberFindForm  from '../../common/nonconformanceFindForm/nonconformanceFindForm';
import  openOperationFindForm  from '../../common/operationFindForm/operationFindForm';
import  openWorkCenterFindForm  from '../../common/workCenterFind/workCenterFind';
import  openDepartmentFindForm  from '../../common/departmentFindForm/departmentFindForm';
import  openProcessFindForm  from '../../common/processCodeFindForm/processCodeFindForm';
import assetNumberFindForm  from '../../common/assetNumberFindForm/assetNumberFindForm';
import skillLevelFindForm from '../../common/skillLevelFindForm/skillLevelFindForm';
import loginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
import repairOrderFindForm from '../../common/repairOrderFindForm/repairOrderFindForm';
import workOrderTypeFindForm from '../../common/workOrderTypeFindForm/workOrderTypeFindForm';

import 'angular-ui-sortable';

let workInstructionQuery = angular.module('workinstructionquery', [
    'ui.router',
    'ui.bootstrap',
    openWorkOrderFindForm.name, openPartNumberFindForm.name, openProjectFindForm.name,
    openContractFindForm.name, openProductGroupFindForm.name, openProductSubGroupFindForm.name,
    openCustomerFindForm.name, openRouteCodeFindForm.name, openNcNumberFindForm.name, openOperationFindForm.name,
    openWorkCenterFindForm.name, openDepartmentFindForm.name, openProcessFindForm.name, assetNumberFindForm.name,
    skillLevelFindForm.name, loginIdFindForm.name, repairOrderFindForm.name, workOrderTypeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionquery', {
                //abstract: true,
                "url":      '/workinstructionquery',
                "template": '<workinstructionquery></workinstructionquery>',
                "params":   {
                    "accessType": null,
                    "data":       null
                },
            });
    })
    .directive('workinstructionquery', workInstructionQueryComponent)
    .factory('workinstructionqueryservice', workInstructionQueryService.factory);
export default workInstructionQuery;
