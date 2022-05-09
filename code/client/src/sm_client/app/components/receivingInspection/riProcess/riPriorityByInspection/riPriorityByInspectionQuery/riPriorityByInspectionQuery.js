// LINT_TAG A23DFFE5A7775E18E4CAE7DDB3A27BFE3A22E8D75FDB42B1E5684DA4F643E2C1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
