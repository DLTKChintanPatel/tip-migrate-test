// LINT_TAG 922FF31DB0FC390FFB5D0898CBEB2AC5E5090E71FD227734979E44693288B745
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../grid/grid';
import riMaintainLocByInspectionQueryComponent from './riMaintainLocByInspectionQuery.component';
import riMaintainLocByInspectionQueryService from './riMaintainLocByInspectionQuery.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import ReceiverFindForm from '../../../../common/receiverFindForm/receiverFindForm';
import poNumberFindForm from '../../../../common/poNumberFindForm/poNumberFindForm';
import SupplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
import FactoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import WarehouseFindForm from '../../../../common/warehouseFindForm/warehouseFindForm';

let riMaintainLocByInspectionQuery = angular.module('riMaintainLocByInspectionQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid',
    partNumberFindForm.name, ReceiverFindForm.name, poNumberFindForm.name, SupplierFindForm.name, LocationFindForm.name, FactoryFindForm.name, WarehouseFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintainlocbyinspection.rimaintainlocbyinspectionquery', {
                url: '/rimaintainlocbyinspectionquery',
                template: '<rimaintainlocbyinspectionquery></rimaintainlocbyinspectionquery>'
            });
    })
.directive('rimaintainlocbyinspectionquery', riMaintainLocByInspectionQueryComponent)
.factory('riMaintainLocByInspectionQueryService', riMaintainLocByInspectionQueryService.factory);

export default riMaintainLocByInspectionQuery;
