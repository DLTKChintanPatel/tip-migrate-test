// LINT_TAG CB5183FF18110725D9E1C3C854A09643C3B81AE361124BA91798C74561CF0519
// import '../../styles/devExTheme.css!';
import angular from 'angular';
import './nonconformance/nonconformance';
// import './nonconformance/ncadministration/ncGeneral/contractToLocationRelation/contractToLocationRelation';
// import './nonconformance/ncadministration/ncGeneral/contractToProgramRelation/contractToProgramRelation';
// import './nonconformance/ncadministration/ncGeneral/defectLocationToDefectRelation/defectLocationToDefectRelation';
// import './nonconformance/ncadministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplate';
// import './nonconformance/ncadministration/ncGeneral/defectToFactoryRelation/defectToFactoryRelation';
// import './nonconformance/ncadministration/ncGeneral/factoryTodefectRelation/factoryTodefectRelation';
// import './nonconformance/ncadministration/ncGeneral/factoryToOperationRelation/factoryToOperationRelation';
// import './nonconformance/ncadministration/ncGeneral/processToDefectRelation/processToDefectRelation';
// import './nonconformance/ncadministration/ncGeneral/programToProjectRelation/programToProjectRelation';
// import './nonconformance/ncadministration/ncGeneral/projectToProgramRelation/projectToProgramRelation';
// import './nonconformance/ncadministration/ncGeneral/programToNcrApprovalRelation/programToNcrApprovalRelation';
// import './nonconformance/ncadministration/ncGeneral/projectToNcrApprovalRelation/projectToNcrApprovalRelation';
// import './nonconformance/ncadministration/ncGeneral/factoryToDispositionRelation/factoryToDispositionRelation';
// import './nonconformance/ncadministration/ncGeneral/dayOfWeek/dayOfWeek';
// import './nonconformance/ncadministration/ncGeneral/ncEscalation/ncEscalation';
// import './correctiveAction/caAdministration/caGeneral/caEscalation/caEscalation';
import './nonconformance/ncadministration/ncTypeSetup/ncTypeSetup';
// import './nonconformance/ncadministration/ncProcessReportType/ncProcessReportType';
// import './nonconformance/ncadministration/ncReports/ncReports';
// import './ncvoid/ncvoid';
// import './complaintHandling/complaintHandling';
import './transfer/transfer';
import './dashboard/dashboard';
// import './auditprocess/auditprocess';
// import './auditscheduling/auditscheduling';
// import './supplierCategory/supplierCategory';
//import './codeMaintenance/codeMaintenance';
// import './codeMaintenance/operationCode/operationCode';
// import './codeMaintenance/specificInstruction/specificInstruction';
// import './codeMaintenance/specificCriteria/specificCriteria';
// import './codeMaintenance/ipCommonCriteria/ipCommonCriteria';
// import './codeMaintenance/itemMaster/itemMaster';
// import './auditAdministration/auditAdministration';
// import './correctiveAction/correctiveAction';
// import './sourceInspection/sourceInspection';
// import './processMonthlyResults/processMonthlyResults';
// import './supplierMaster/supplierMaster';
import './shopFloorExecution/shopFloorExecution';
// import './supplierManagement/supplierManagement'
// import './deviceApproval/deviceApproval'
import './dashboard/dataManager/dataManager';
import './dashboard/chartWizard/chartWizard';
// import './ipInspect/ipInspect';
// import './fai/fai';
// import './snTestInspectionTracebleConfigMaintenance/snTestInspTcMaintenance';
// import './documentViewer/documentViewer';
// import './traceableConfiguration/traceableConfiguration';
// import './masterData/masterData';
// import './operationToCommonRelation/operationToCommonRelation';
// import './partGroupToCommonRelation/partGroupToCommonRelation';
// import './ipCommodityToCommonRelation/ipCommodityToCommonRelation';
// import './processToCommonRelation/processToCommonRelation';
// import './serialAssign/serialAssign';
// import './codeMaintenance/dataSegment/dataSegment';
// import './codeMaintenance/approvalGroup/approvalGroup';
// import './workInstruction/workInstruction';
// import './accessControl/accessControl';
//import './receivingInspection/receivingInspection';

// import './codeMaintenance/dmCategory/dmCategory';
// import './codeMaintenance/keyWord/keyWord';
// import './codeMaintenance/department/department';
// import './auditAdministration/auditTypeToCommonCrit/amAuditTypeToCommonRelation';
// import './auditAdministration/commodityToCommonCrit/amCommodityToCommonRelation';
// import './auditAdministration/processToCommonCrit/amProcessToCommonRelation';
// import './auditAdministration/partGroupToCommonCrit/amPartGroupToCommonRelation';
//import './riAdministration/riParameters/riParameters.js';
//import './riAdministration/riCommonCriteria/riCommonCriteria';
// import './auditAdministration/amCommonCriteria/amCommonCriteria';
// import './auditAdministration/amSpecificCriteria/amSpecificCriteria';
//import './codeMaintenance/assetStatus/assetStatus';
//import statisticalProcessControl from './statisticalProcessControl/statisticalProcessControl';

import DataService from '../common/dataservice/dataService';
import error from './error/error';
import ComponentController from './components.controller';
import 'angularjs-dropdown-multiselect';

// import dmCategory from './codeMaintenance/dmCategory/dmCategory';
//import keyWord from './codeMaintenance/keyWord/keyWord';
// import keyWord from './codeMaintenance/keyWord/keyWord';
// import chEscalation from './complaintHandling/chAdministration/chGeneral/chEscalation/chEscalation';
// import chVoidComplaint from './complaintHandling/chAdministration/chGeneral/chVoidComplaint/chVoidComplaint';
// import trainingManagement from './trainingManagement/trainingManagement';
import temperatureControlledMaterial from './temperatureControlledMaterial/temperatureControllerMaterial';

export default angular.module( 'app.components', [
    'app.nonconformance',
	// 'app.complainthandling',
    // 'app.ncvoid',
    'app.nctypesetup',
    // 'app.contracttolocationrelation',
    // 'app.contracttoprogramrelation',
    // 'app.defectlocationtodefectrelation',
    // 'app.nctaskplantemplate',
    // 'app.defecttofactoryrelation',
    // 'app.factorytodefectrelation',
    // 'app.factorytooperationrelation',
    // 'app.processtodefectrelation',
    // 'app.programtoprojectrelation',
    // 'app.projecttoprogramrelation',
    // 'app.programtoncrapprovalrelation',
    // 'app.projecttoncrapprovalrelation',
    // 'app.factorytodispositionrelation',
    // 'dayofweek',
    // 'app.ncescalation',
// 'app.caescalation',
    // 'app.auditprocess',
    // 'app.auditscheduling',
    // 'app.operationcode',
    'dashboard',
    'transfer',
    // "app.suppliercategory",
    //'app.codemaintenance',
    // 'app.auditadministration',
    // 'app.correctiveaction',
    // 'app.sourceinspection',
    // 'app.processmonthlyresults',
    // 'app.suppliermaster',
    // 'app.suppliermanagement',
    'ui.bootstrap',
    'dataManager',
    'chartWizard',
    'app.shopfloorexecution',
    // 'app.ipinspect',
    // 'app.fai',
    // 'serialAssign',
    // 'app.documentviewer',
    // 'app.specificcriteria',
    // 'app.ipcommoncriteria',
    // 'app.masterdata',
    // 'app.traceableconfiguration',
    // 'app.deviceapproval',
    // 'app.sntestinsptcmaintenance',
    // 'app.operationtocommonrelation',
    // 'app.partgrouptocommonrelation',
    // 'app.ipcommoditytocommonrelation',
    // 'app.processtocommonrelation',
    // 'app.datasegment',
    // 'app.approvalgroup',
    // 'app.dmcategory',
    // 'app.workinstruction',
    // 'app.itemmaster',
    // 'app.ncprocessreporttype',
    // 'app.ncreports',
    error.name,
    'angularjs-dropdown-multiselect',
    // 'app.accessControl',
    //'app.receivinginspection',
    // 'app.amaudittypetocommonrelation',
    // 'app.amcommoditytocommonrelation',
    // 'app.amprocesstocommonrelation',
    // 'app.ampartgrouptocommonrelation',
    // 'app.keyword',
    //'app.assetstatus',
    // 'app.amcommoncriteria',
    // 'app.amspecificcriteria',
    //'app.riparameters',
    //'app.ricommoncriteria',
    //statisticalProcessControl.name,
    // chEscalation.name,
    // chVoidComplaint.name,
    // trainingManagement.name
    temperatureControlledMaterial.name
] )
    .controller( 'ComponentController', ComponentController );
