// LINT_TAG 974ECF5DC941C1071788E99C38380A9C531D52A7BDA20284003929DA33CB3FDE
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

import 'angular-ui-sortable';

let mdRoutingQuery = angular.module('mdroutingquery', [
    'ui.router',
    'ui.bootstrap',
    openNcNumberFindForm.name, openOperationFindForm.name, openWorkCenterFindForm.name,
    openDepartmentFindForm.name, openProcessFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdrouting.mdroutingquery', {
                //abstract: true,
                url: '/mdroutingquery',
                template: '<mdroutingquery></mdroutingquery>'
            });
    })
.directive('mdroutingquery', mdRoutingQueryComponent)
.factory('mdroutingqueryservice', mdRoutingQueryService.factory);
export default mdRoutingQuery;