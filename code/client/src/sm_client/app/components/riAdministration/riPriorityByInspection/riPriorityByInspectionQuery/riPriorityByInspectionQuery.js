// LINT_TAG CFCE3AB8D54AD2D666B92F0CED7DA1134E8095D58BCB6CB2EC0EA3D4E7C740C5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import riPriorityByInspectionQueryComponent from './riPriorityByInspectionQuery.component';
import riPriorityByInspectionQueryService from './riPriorityByInspectionQuery.svc';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import ReceiverFindForm from '../../../common/receiverFindForm/receiverFindForm';
import poNumberFindForm from '../../../common/poNumberFindForm/poNumberFindForm';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';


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
