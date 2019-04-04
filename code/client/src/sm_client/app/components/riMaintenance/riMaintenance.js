// LINT_TAG D5F2ADC3B5B0EE563AA7A605CB2A8E3A61A6FA9FE036F7E384E009C5BC64FBF3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riMaintenanceComponent from './riMaintenance.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riMaintenanceList from './riMaintenanceList/riMaintenanceList';
import riMaintenanceIdentification from './riMaintenanceIdentification/riMaintenanceIdentification';
import riMaintenanceDateDetail from './riMaintenanceDateDetail/riMaintenanceDateDetail';
import riMaintenanceClauseCode from './riMaintenanceClauseCode/riMaintenanceClauseCode';
import riMaintenanceTraceableCodes from './riMaintenanceTraceableCodes/riMaintenanceTraceableCodes';
// import riMaintenanceCriteria from './riMaintenanceCriteria/riMaintenanceCriteria';
// import RITraceableResult from './riMaintenanceResult/traceableResult/traceableResult';
// import RINonTraceableResult from './riMaintenanceResult/nonTraceableResult/nonTraceableResult';
import riMaintenanceService from './riMaintenance.svc';
import riMaintenanceDomain from './riMaintenance.domain';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import RIInitiation from '../receivingInspection/receivingInspectionModals/RIInitiation/RIInitiation.js';
import RISerialNumber from '../receivingInspection/receivingInspectionModals/RISerialNumber/RISerialNumber';
import RITraceability from '../receivingInspection/receivingInspectionModals/RITraceability/RITraceability';
import RiAuditTrail from '../receivingInspection/receivingInspectionModals/RiAuditTrail/RiAuditTrail';
// import RiNcHistory from '../receivingInspection/receivingInspectionModals/RiNcHistory/RiNcHistory';

// import RiCommodityToCommonCrit from './commodityToCommonCrit/riCommodityToCommonRelation';
// import RiPartGroupToCommonRelation from './partGroupToCommonCrit/riPartGroupToCommonRelation';
// import RiClauseToCommonRelation from './clauseToCommonCrit/riClauseToCommonRelation';

import partNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import partGroupFindForm from '../common/partGroupFindForm/partGroupFindForm';
import commodityFindForm from '../common/commodityFindForm/commodityFindForm';
import supplierFindForm from '../common/supplierFindForm/supplierFindForm';
import manufacturerFindForm from '../common/manufacturerFindForm/manufacturerFindForm';
import customerFindForm from '../common/customerFindForm/customerFindForm';
import warehouseFindForm from '../common/warehouseFindForm/warehouseFindForm';
import partFamilyFindForm from '../common/partFamilyFindForm/partFamilyFindForm';

import 'angular-ui-sortable';
let riMaintenance = angular.module('app.rimaintenance', [
    'ui.router',
    'ui.bootstrap',
    riMaintenanceList.name,
    riMaintenanceIdentification.name,
    riMaintenanceDateDetail.name,
    riMaintenanceClauseCode.name,
    riMaintenanceTraceableCodes.name,
    // riMaintenanceCriteria.name,
    // RINonTraceableResult.name,
    // RITraceableResult.name,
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
    partFamilyFindForm.name,
    RITraceability.name,
    RiAuditTrail.name,
    // RiNcHistory.name,
    // RiCommodityToCommonCrit.name,
    // RiPartGroupToCommonRelation.name,
    // RiClauseToCommonRelation.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintenance', {
                abstract: true,
                url: '/rimaintenance',
                template: '<rimaintenance></rimaintenance>'
            });
    })
.directive('rimaintenance', riMaintenanceComponent)
.factory('riMaintenanceDomain', riMaintenanceDomain.factory)
.factory('riMaintenanceService', riMaintenanceService.factory)
export default riMaintenance;
