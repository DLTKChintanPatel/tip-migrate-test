// LINT_TAG 556CD83C8147F6B1FC7D56D171D5B4D64CF552887A878DCB67706142A87F26C3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdRoutingQueryComponent from './mdRoutingQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import mdRoutingQueryService from './mdRoutingQuery.svc';
import  openNcNumberFindForm  from '../../../common/nonconformanceFindForm/nonconformanceFindForm';
import  openOperationFindForm  from '../../../common/operationFindForm/operationFindForm';
import  openWorkCenterFindForm  from '../../../common/workCenterFind/workCenterFind';
import  openDepartmentFindForm  from '../../../common/departmentFindForm/departmentFindForm';
import  openProcessFindForm  from '../../../common/processCodeFindForm/processCodeFindForm';
import assetNumberFindForm  from '../../../common/assetNumberFindForm/assetNumberFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';

import 'angular-ui-sortable';

let mdRoutingQuery = angular.module('mdroutingquery', [
    'ui.router',
    'ui.bootstrap',
    openNcNumberFindForm.name, openOperationFindForm.name, openWorkCenterFindForm.name,
    openDepartmentFindForm.name, openProcessFindForm.name, assetNumberFindForm.name, skillLevelFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdrouting.mdroutingquery', {
                //abstract: true,
                "url":      '/mdroutingquery',
                "template": '<mdroutingquery></mdroutingquery>',
                "params":   {
                    "accessType": null,
                    "module":     null
                }
            });
    })
    .directive('mdroutingquery', mdRoutingQueryComponent)
    .factory('mdroutingqueryservice', mdRoutingQueryService.factory);
export default mdRoutingQuery;