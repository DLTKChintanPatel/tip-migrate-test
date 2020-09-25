// LINT_TAG 4D740D91D92AD2938BB5D2D862D1DD3355BB3AF2EBD57F3E2B27FA3319345B4B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import apqTrackingReportComponent from './apqTrackingReport.component.js';
import apqTrackingReportService from './apqTrackingReport.svc';

import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../../common/programFindForm/programFindForm';
import ProjectFindForm from '../../../common/projectFindForm/projectFindForm';
import ContractFindForm from '../../../common/contractFindForm/contractFindForm';
import CommodityFindForm from '../../../common/commodityFindForm/commodityFindForm';
import PoNumberFindForm from '../../../common/poNumberFindForm/poNumberFindForm';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import ModelNumberFindForm from '../../../common/modelNumberFindForm/modelNumberFindForm';
import PartCriticalityFindForm from '../../../common/partCriticalityFindForm/partCriticalityFindForm';
import ProductGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm';

let apqTrackingReport = angular.module('apqTrackingReport', [
    'ui.router',
    'ui.bootstrap',
    PartNumberFindForm.name,
    ProgramFindForm.name,
    ProjectFindForm.name,
    ContractFindForm.name,
    CommodityFindForm.name,
    PoNumberFindForm.name,
    SupplierFindForm.name,
    CustomerFindForm.name,
    LoginIdFindForm.name,
    ModelNumberFindForm.name,
    PartCriticalityFindForm.name,
    ProductGroupFindForm.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.apqreports.apqtrackingreport', {
        "url":      '/apqtrackingreport',
        "template": '<apqtrackingreport></apqtrackingreport>'
    });
})
    .directive('apqtrackingreport', apqTrackingReportComponent)
    .factory('apqTrackingReportService', apqTrackingReportService.factory);

export default apqTrackingReport;
