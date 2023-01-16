// LINT_TAG 118E6098EB23032293401153B3805F392F0BEA6029C6E8985D390F957E9A798
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import receivingInspectionComponent from './receivingInspection.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import receivingInspectionList from './receivingInspectionList/receivingInspectionList';
import receivingInspectionIdentification from './receivingInspectionIdentification/receivingInspectionIdentification';
import receivingInspectionCriteria from './receivingInspectionCriteria/receivingInspectionCriteria';
import RITraceableResult from './receivingInspectionResult/traceableResult/traceableResult';
import RINonTraceableResult from './receivingInspectionResult/nonTraceableResult/nonTraceableResult';
import receivingInspectionService from './receivingInspection.svc';
import receivingInspectionDomain from './receivingInspection.domain';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import RIInitiation from './receivingInspectionModals/RIInitiation/RIInitiation.js';
import RISkipLot from './receivingInspectionModals/RISkipLot/RISkipLot.js';
import RISerialNumber from './receivingInspectionModals/RISerialNumber/RISerialNumber';
import RITraceability from './receivingInspectionModals/RITraceability/RITraceability';
import RiNcHistory from './receivingInspectionModals/RiNcHistory/RiNcHistory';
import RiAuditTrail from './receivingInspectionModals/RiAuditTrail/RiAuditTrail';
import SourceCreate from '../sourceInspection/sourceCreate/sourceCreate';
import InspectionLevelToLotQty from './inspectionLevelToLotQty/inspectionLevelToLotQty';
import RIAssociatedSubTierSuppliersListing from './receivingInspectionModals/riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing';
import riSelectSI from './receivingInspectionModals/riSelectSI/riSelectSI';

import RiCommodityToCommonCrit from './commodityToCommonCrit/riCommodityToCommonRelation';
import RiPartGroupToCommonRelation from './partGroupToCommonCrit/riPartGroupToCommonRelation';
import RiClauseToCommonRelation from './clauseToCommonCrit/riClauseToCommonRelation';

import partNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import partGroupFindForm from '../common/partGroupFindForm/partGroupFindForm';
import commodityFindForm from '../common/commodityFindForm/commodityFindForm';
import supplierFindForm from '../common/supplierFindForm/supplierFindForm';
import manufacturerFindForm from '../common/manufacturerFindForm/manufacturerFindForm';
import customerFindForm from '../common/customerFindForm/customerFindForm';
import warehouseFindForm from '../common/warehouseFindForm/warehouseFindForm';
import partFamilyFindForm from '../common/partFamilyFindForm/partFamilyFindForm';
import DataSegmentFindForm from './../common/dataSegmentFindForm/dataSegmentFindForm';
import OperationFindForm from '../common/operationFindForm/operationFindForm';
import RIInventoryMaster from './receivingInspectionModals/RIInventoryMaster/RIInventoryMaster';
import queryBuilder from './../common/queryBuilder/queryBuilder';
import emailReport from './../common/emailReport/emailReport';
import riTraceableElementSelect from './receivingInspectionModals/riTraceableElementSelect/riTraceableElementSelect';

import 'angular-ui-sortable';
import { PartGroupToCommonRelation } from "./partGroupToCommonCrit/riPartGroupToCommonRelation.component";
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
    RISkipLot.name,
    RISerialNumber.name,
    partNumberFindForm.name,
    partGroupFindForm.name,
    commodityFindForm.name,
    supplierFindForm.name,
    manufacturerFindForm.name,
    customerFindForm.name,
    warehouseFindForm.name,
    partFamilyFindForm.name,
    RITraceability.name,
    RiNcHistory.name,
    RiCommodityToCommonCrit.name,
    RiClauseToCommonRelation.name,
    RiAuditTrail.name,
    SourceCreate.name,
    InspectionLevelToLotQty.name,
    DataSegmentFindForm.name,
    OperationFindForm.name,
    RIInventoryMaster.name,
    queryBuilder.name,
    RIAssociatedSubTierSuppliersListing.name,
    riSelectSI.name,
    emailReport.name,
    riTraceableElementSelect.name

])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection', {
                "abstract": true,
                "url":      '/receivinginspection',
                "template": '<receivinginspection></receivinginspection>'
            });
    })
    .directive('receivinginspection', receivingInspectionComponent)
    .factory('receivingInspectionDomain', receivingInspectionDomain.factory)
    .factory('receivingInspectionService', receivingInspectionService.factory);
export default receivingInspection;
