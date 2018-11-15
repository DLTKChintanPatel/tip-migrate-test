// LINT_TAG F626E3394FA5F0EFB6F5B6A37288F1F88B0E72DF695F2B666D80BD1F66CF9663
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import receivingInspectionComponent from './receivingInspection.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import receivingInspectionList from './receivingInspectionList/receivingInspectionList';
import receivingInspectionIdentification from './receivingInspectionIdentification/receivingInspectionIdentification';
import receivingInspectionCriteria from './receivingInspectionCriteria/receivingInspectionCriteria';
import RITraceableResult from './receivingInspectionResult/traceableResult/traceableResult';
import RINonTraceableResult from './receivingInspectionResult/nonTraceableResult/nonTraceableResult';
import receivingInspectionService from './receivingInspection.svc';
import receivingInspectionDomain from './receivingInspection.domain';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import RIInitiation from './receivingInspectionModals/RIInitiation/RIInitiation.js';
import RISerialNumber from './receivingInspectionModals/RISerialNumber/RISerialNumber';

import partNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import partGroupFindForm from '../common/partGroupFindForm/partGroupFindForm';
import commodityFindForm from '../common/commodityFindForm/commodityFindForm';
import supplierFindForm from '../common/supplierFindForm/supplierFindForm';
import manufacturerFindForm from '../common/manufacturerFindForm/manufacturerFindForm';
import customerFindForm from '../common/customerFindForm/customerFindForm';
import warehouseFindForm from '../common/warehouseFindForm/warehouseFindForm';
import partFamilyFindForm from '../common/partFamilyFindForm/partFamilyFindForm';

import 'angular-ui-sortable';
let receivingInspection = angular.module('app.receivinginspection', [
    'ui.router',
    'ui.bootstrap',
    receivingInspectionList.name,
    receivingInspectionIdentification.name,
    receivingInspectionCriteria.name,
    RINonTraceableResult.name,
    RITraceableResult.name,
    messageDialogBox.name,
    RIInitiation.name,
    RISerialNumber.name,
    partNumberFindForm.name,
    partGroupFindForm.name,
    commodityFindForm.name,
    supplierFindForm.name,
    manufacturerFindForm.name,
    customerFindForm.name,
    warehouseFindForm.name,
    partFamilyFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection', {
                abstract: true,
                url: '/receivinginspection',
                template: '<receivinginspection></receivinginspection>'
            });
    })
.directive('receivinginspection', receivingInspectionComponent)
.factory('receivingInspectionDomain', receivingInspectionDomain.factory)
.factory('receivingInspectionService', receivingInspectionService.factory)
export default receivingInspection;