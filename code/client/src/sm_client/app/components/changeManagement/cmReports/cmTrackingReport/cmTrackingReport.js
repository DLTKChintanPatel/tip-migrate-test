// LINT_TAG DD9DAE629FC19A2F71E70891A0AA5AA0354F4B0B3858E7A44419AC6F9F00669D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import cmTrackingReportComponent from './cmTrackingReport.component.js';
import cmTrackingReportService from './cmTrackingReport.svc';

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

let cmTrackingReport = angular.module('cmTrackingReport', [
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
    $stateProvider.state('app.cmreports.cmtrackingreport', {
        "url":      '/cmtrackingreport',
        "template": '<cmtrackingreport></cmtrackingreport>'
    });
})
    .directive('cmtrackingreport', cmTrackingReportComponent)
    .factory('cmTrackingReportService', cmTrackingReportService.factory);

export default cmTrackingReport;
