// LINT_TAG D176A0547EEE44BC8FDA68ACD64146668BA8E3181DB88B137E4FFFCC68E6B992
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import riPriorityByInspectionQueryComponent from './riPriorityByInspectionQuery.component';
import riPriorityByInspectionQueryService from './riPriorityByInspectionQuery.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import ReceiverFindForm from '../../../../common/receiverFindForm/receiverFindForm';
import poNumberFindForm from '../../../../common/poNumberFindForm/poNumberFindForm';
import SupplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';


let riPriorityByInspectionQuery = angular.module('riPriorityByInspectionQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid',
    partNumberFindForm.name, ReceiverFindForm.name, poNumberFindForm.name, SupplierFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybyinspection.riprioritybyinspectionquery', {
                url: '/riprioritybyinspectionquery',
                template: '<riprioritybyinspectionquery></riprioritybyinspectionquery>'
            });
    })
.directive('riprioritybyinspectionquery', riPriorityByInspectionQueryComponent)
.factory('riPriorityByInspectionQueryService', riPriorityByInspectionQueryService.factory);

export default riPriorityByInspectionQuery;
