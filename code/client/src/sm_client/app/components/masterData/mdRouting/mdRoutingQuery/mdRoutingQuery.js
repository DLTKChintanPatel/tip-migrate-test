// LINT_TAG E934C34BC14865A89C41274D84348543EFC61CA78616DE724C0F5E141F43D32A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdRoutingQueryComponent from './mdRoutingQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
                "template": '<mdroutingquery></mdroutingquery>'
            });
    })
    .directive('mdroutingquery', mdRoutingQueryComponent)
    .factory('mdroutingqueryservice', mdRoutingQueryService.factory);
export default mdRoutingQuery;