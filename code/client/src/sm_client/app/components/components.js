// LINT_TAG 8BA62990B4B81CE1340D75ACBCC02EAB208D1D3B792F80895C052AA51E0B66B7
// import '../../styles/devExTheme.css!';
import angular from 'angular';
// import './nonconformance/nonconformance';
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
// import './nonconformance/ncadministration/ncTypeSetup/ncTypeSetup';
// import './nonconformance/ncadministration/ncProcessReportType/ncProcessReportType';
// import './nonconformance/ncadministration/ncReports/ncReports';
// import './complaintHandling/complaintHandling';
// import './ncvoid/ncvoid';
import './transfer/transfer';
import './dashboard/dashboard';
// import './auditprocess/auditprocess';
// import './auditscheduling/auditscheduling';
// import './supplierCategory/supplierCategory';
import './codeMaintenance/codeMaintenance';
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
// import './shopFloorExecution/shopFloorExecution';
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
// import configurationInterface from './configurationInterface/configurationInterface';
// import './receivingInspection/receivingInspection';
// import './codeMaintenance/dmCategory/dmCategory';
// import './codeMaintenance/department/department';
// import './auditAdministration/auditTypeToCommonCrit/amAuditTypeToCommonRelation';
// import './auditAdministration/commodityToCommonCrit/amCommodityToCommonRelation';
// import './auditAdministration/processToCommonCrit/amProcessToCommonRelation';
// import './auditAdministration/partGroupToCommonCrit/amPartGroupToCommonRelation';
// import './riAdministration/riParameters/riParameters.js';
// import './riAdministration/riFai/riFai.js';
// import './riAdministration/riCommonCriteria/riCommonCriteria';
// import './riAdministration/riDefaultCriteria/riDefaultCriteria';
// import './riAdministration/riSpecificCritreria/riSpecificCriteria';
// import './riAdministration/riMasterRelation/riMasterRelation';
// import './riMaintenance/riMaintenance';
// import './codeMaintenance/keyword/keyword';
// import './codeMaintenance/dmTaskCode/dmTaskCode';
// import './codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate';
// import './codeMaintenance/dmEscalation/dmEscalation';
// import './codeMaintenance/dmVoidDocument/dmVoidDocument';
// import './codeMaintenance/approvalGroup/approvalGroup';
// import './codeMaintenance/dmDepartmentToApprovalRelation/dmDepartmentToApprovalRelation';
// //import './dmType/dmTypeList/dmTypeList';
// import './codeMaintenance/dmType/dmType';
// import './trainingManagement/trainingManagement';
// import './trainingManagement/tmProcess/tmClassScheduling/tmClassScheduling';
// import './trainingManagement/tmProcess/tmPersonnelMaster/tmPersonnelMaster';
// import './trainingManagement/tmProcess/tmSkillLevel/tmSkillLevel';
// import './trainingManagement/tmProcess/tmPersonnelToSkillRelation/tmPersonnelToSkillRelation';
// import './auditAdministration/amCommonCriteria/amCommonCriteria';
// import './auditAdministration/amSpecificCriteria/amSpecificCriteria';
// import './codeMaintenance/specificCalibration/specificCalibration';
// import './codeMaintenance/commonCalibration/commonCalibration';
// import './receivingInspection/riProcess/riMaintainLocByInspection/riMaintainLocByInspection';
// import './receivingInspection/riProcess/riPriorityByInspection/riPriorityByInspection';
// import riPriorityByPartNumber from './receivingInspection/riProcess/riPriorityByPartNumber/riPriorityByPartNumber';
// import riPriorityByPoLineNumber from './receivingInspection/riProcess/riPriorityByPoLineNumber/riPriorityByPoLineNumber';
// import riPriorityByProject from './receivingInspection/riProcess/riPriorityByProject/riPriorityByProject';
// import riClause from './riAdministration/riClause/riClause';
// import './ipInspectAdministration/ipGlobalParams/ipGlobalParams';
// import './ipInspectAdministration/ipTypeParams/ipTypeParams';
// import './ipInspectAdministration/ipDefaultCriteria/ipDefaultCriteria';
// import './ipInspectAdministration/ipMaintenance/ipMaintenance';
// import './statisticalProcessControl/statisticalProcessControl';
// //import './codeMaintenance/assetStatus/assetStatus';
// import './codeMaintenance/commonCalibration/commonCalibration';
// import './codeMaintenance/defaultCalibration/defaultCalibration';
// import './codeMaintenance/sessionVariables/sessionVariables';
// import './codeMaintenance/procedureToCommonRelation/procedureToCommonRelation';
// import './codeMaintenance/programToNotificationRelation/programToNotificationRelation';
// import './codeMaintenance/assetInventory/assetInventory';
// import './codeMaintenance/assetRepair/assetRepair';
// import './codeMaintenance/gtPMSchedule/gtPMSchedule';
// import './codeMaintenance/gtCertificationLetter/gtCertificationLetter';
// import './codeMaintenance/gtCalibrationSchedule/gtCalibrationSchedule';
// //import './codeMaintenance/assetFamily/assetFamily';
// //import './codeMaintenance/sessionVariables/sessionVariables';
// import './codeMaintenance/gtType/gtType';
//import './codeMaintenance/assetStatus/assetStatus';
//import './codeMaintenance/dmTypeEscalation/dmTypeEscalation';
import DataService from '../common/dataservice/dataService';
import error from './error/error';
import ComponentController from './components.controller';
import 'angularjs-dropdown-multiselect';
// import './codeMaintenance/documentManagement/documentManagement';
// import dmCategory from './codeMaintenance/dmCategory/dmCategory';
// import keyword from './codeMaintenance/keyword/keyword';
// import  './codeMaintenance/gtMaster/gtMaster';
// import './codeMaintenance/assetInventory/assetInventory';
// import './codeMaintenance/assetRepair/assetRepair';
// import './codeMaintenance/gtTransaction/gtTransaction';
// import checkInTransaction from './gageAndTool/process/transactions/checkInTransaction/checkInTransaction';
// import './codeMaintenance/gtInTransaction/gtInTransaction';
// import './codeMaintenance/assetTransaction/assetTransaction';
// import './codeMaintenance/gtEscalation/gtEscalation';
// import './codeMaintenance/issuetoUpdate/issuetoUpdate';
// import './correctiveAction/caAdministration/caCodeMaintenance/caCategory/caCategory';
// import './correctiveAction/caAdministration/caCodeMaintenance/caHumanFactoryCategory/caHumanFactoryCategory';
// import './complaintHandling/chAdministration/chModuleSetup/chLetterType/chLetterType';
// import chProcessReportType from './complaintHandling/chAdministration/chModuleSetup/chProcessReportType/chProcessReportType';
// import chEscalation from './complaintHandling/chAdministration/chGeneral/chEscalation/chEscalation';
// import chVoidComplaint from './complaintHandling/chAdministration/chGeneral/chVoidComplaint/chVoidComplaint';
// import './codeMaintenance/dmHeaderPage/dmHeaderPage';
// import './gtProcess/gtProcess';

//import approvalGroup from './codeMaintenance/approvalGroup/approvalGroup';
// import temperatureControllerMaterial from "./temperatureControlledMaterial/temperatureControllerMaterial";

export default angular.module('app.components', [
    // 'app.nonconformance',
    // 'app.complainthandling',
    // 'app.ncvoid',
    // 'app.nctypesetup',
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
    // configurationInterface.name,
    // "app.suppliercategory",
    'app.codemaintenance',
    // 'app.auditadministration',
    // 'app.correctiveaction',
    // 'app.sourceinspection',
    // 'app.processmonthlyresults',
    // 'app.suppliermaster',
    // 'app.suppliermanagement',
    'ui.bootstrap',
    'dataManager',
    'chartWizard',
    // 'app.shopfloorexecution',
    // 'app.ipinspect',
    // 'app.fai',
    // 'serialAssign',
    // 'app.documentviewer',
    // 'app.specificcriteria',
    // 'app.ipcommoncriteria',
    // 'app.masterdata',
    // 'app.traceableconfiguration',
    // // 'app.deviceapproval',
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
    // 'app.receivinginspection',
    // 'app.amaudittypetocommonrelation',
    // 'app.amcommoditytocommonrelation',
    // 'app.amprocesstocommonrelation',
    // 'app.ampartgrouptocommonrelation',
    // 'app.keyword',
    // //'app.assetstatus',
    // 'app.amcommoncriteria',
    // 'app.amspecificcriteria',
    // 'app.riparameters',
    // 'app.rifai',
    // 'app.ricommoncriteria',
    // 'app.ridefaultcriteria',
    // 'app.rispecificcriteria',
    // 'app.rimaintainlocbyinspection',
    // 'app.riprioritybyinspection',
    //  riPriorityByPartNumber.name,
    //  riPriorityByPoLineNumber.name,
    //  riPriorityByProject.name,
    // 'app.dmtaskcode',
    // 'app.dmtaskplantemplate',
    // 'app.dmescalation',
    // 'app.dmvoiddocument',
    // checkInTransaction.name,
    // 'app.approvalgroup',
    // riClause.name,
    // 'app.ipglobalparams',
    // 'app.iptypeparams',
    // 'app.ipdefaultcriteria',
    // 'app.ipmaintenance',
    // 'app.statisticalprocesscontrol',
    // 'app.trainingmanagement',
    // 'app.approvalgroup',
    // 'app.dmdepartmenttoapprovalrelation',
    // 'app.dmtype',
    // 'app.specificcalibration',
    // 'app.commoncalibration',
    // 'app.proceduretocommonrelation',
    // 'app.programtonotificationrelation',
    // //'app.assetfamily',
    // //'app.dmtypeescalation'
    // 'app.sessionvariables',
    // 'app.assetinventory',
    // 'app.assetrepair',
    // 'app.gtpmschedule',
    // 'app.gtcertificationletter',
    // 'app.gtcalibrationschedule',
    // 'app.defaultcalibration',
    // 'app.gttype',
    // 'app.documentmanagement',
    // 'app.gtmaster',
    // 'app.assetrepair',
    // 'app.assetinventory',
    // 'app.gttransaction',
    // 'app.gtintransaction',
    // 'app.assettransaction',
    // 'app.gtescalation',
    // 'app.issuetoupdate',
    // 'app.rimasterrelation',
    // 'app.rimaintenance',
    // 'app.cacategory',
    // 'app.chlettertype',
    // 'app.cahumanfactorycategory',
    // chProcessReportType.name,
    // 'app.tmclassscheduling',
    // 'app.tmpersonnelmaster',
    // 'app.tmskilllevel',
    // 'app.tmpersonneltoskillrelation',
    // chEscalation.name,
    // chVoidComplaint.name,
    // 'app.dmheaderpage',
    // 'app.gtprocess'
    // temperatureControllerMaterial.name
])
    .controller('ComponentController', ComponentController);
