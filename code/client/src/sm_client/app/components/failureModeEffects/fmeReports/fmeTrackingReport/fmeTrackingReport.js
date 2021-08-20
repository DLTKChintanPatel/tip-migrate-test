// LINT_TAG 2A089C2FF74B328B6EA8585B75927091965B956AABC7223E6EB58896293C58D3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeTrackingReportComponent from './fmeTrackingReport.component.js';
import fmeTrackingReportService from './fmeTrackingReport.svc';

import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm.js';
import ProgramFindForm from '../../../common/programFindForm/programFindForm.js';
import ProjectFindForm from '../../../common/projectFindForm/projectFindForm.js';
import ContractFindForm from '../../../common/contractFindForm/contractFindForm.js';
import CommodityFindForm from '../../../common/commodityFindForm/commodityFindForm.js';
import PoNumberFindForm from '../../../common/poNumberFindForm/poNumberFindForm.js';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm.js';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm.js';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm.js';
import ModelNumberFindForm from '../../../common/modelNumberFindForm/modelNumberFindForm.js';
import PartCriticalityFindForm from '../../../common/partCriticalityFindForm/partCriticalityFindForm.js';
import ProductGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm.js';
import ReassigneeFindForm from  '../../../common/reassigneeFindForm/reassigneeFindForm';

let fmeTrackingReport = angular.module('fmeTrackingReport', [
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
    ProductGroupFindForm.name,
    ReassigneeFindForm.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.fmereports.fmetrackingreport', {
        "url":      '/fmetrackingreport',
        "template": '<fmetrackingreport></fmetrackingreport>'
    });
})
    .directive('fmetrackingreport', fmeTrackingReportComponent)
    .factory('fmeTrackingReportService', fmeTrackingReportService.factory);

export default fmeTrackingReport;
