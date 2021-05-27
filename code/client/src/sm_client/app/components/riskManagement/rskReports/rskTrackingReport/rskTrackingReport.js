// LINT_TAG 78851BB220A285D80B7A6956B3BF3DA0A7D117FCBA8A1A4F95E0B48BF0228412
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import rskTrackingReportComponent from './rskTrackingReport.component.js';
import rskTrackingReportService from './rskTrackingReport.svc';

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

let rskTrackingReport = angular.module('rskTrackingReport', [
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
    $stateProvider.state('app.rskreports.rsktrackingreport', {
        "url":      '/rsktrackingreport',
        "template": '<rsktrackingreport></rsktrackingreport>'
    });
})
    .directive('rsktrackingreport', rskTrackingReportComponent)
    .factory('rskTrackingReportService', rskTrackingReportService.factory);

export default rskTrackingReport;
