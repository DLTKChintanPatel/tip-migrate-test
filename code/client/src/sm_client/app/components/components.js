// LINT_TAG CC9666678DE37F30E8C2DB6ED9250ADD21330ADDAB927DFE651DA20FD4BD4B25
// import '../../styles/devExTheme.css!';
import angular from 'angular';

import './nonconformance/nonconformance';
import './nonconformance/ncadministration/ncGeneral/contractToLocationRelation/contractToLocationRelation';
import './nonconformance/ncadministration/ncGeneral/contractToProgramRelation/contractToProgramRelation';
import './nonconformance/ncadministration/ncGeneral/defectLocationToDefectRelation/defectLocationToDefectRelation';
import './nonconformance/ncadministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplate';
import './nonconformance/ncadministration/ncGeneral/defectToFactoryRelation/defectToFactoryRelation';
import './nonconformance/ncadministration/ncGeneral/factoryTodefectRelation/factoryTodefectRelation';
import './nonconformance/ncadministration/ncGeneral/factoryToOperationRelation/factoryToOperationRelation';
import './nonconformance/ncadministration/ncGeneral/processToDefectRelation/processToDefectRelation';
import './nonconformance/ncadministration/ncGeneral/programToProjectRelation/programToProjectRelation';
import './nonconformance/ncadministration/ncGeneral/projectToProgramRelation/projectToProgramRelation';
import './nonconformance/ncadministration/ncGeneral/programToNcrApprovalRelation/programToNcrApprovalRelation';
import './nonconformance/ncadministration/ncGeneral/projectToNcrApprovalRelation/projectToNcrApprovalRelation';
import './nonconformance/ncadministration/ncGeneral/factoryToDispositionRelation/factoryToDispositionRelation';
import './nonconformance/ncadministration/ncGeneral/dayOfWeek/dayOfWeek';
import './nonconformance/ncadministration/ncGeneral/ncEscalation/ncEscalation';
import './correctiveAction/caAdministration/caGeneral/caEscalation/caEscalation';
import './correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplate';
import './serializedTestInspection/snGeneral/traceableelementtransactions/traceableelementtransactions';
import testInspection  from './serializedTestInspection/TestInspect/testInspect';
import './serializedTestInspection/snGeneral/traceelementstatus/traceelementstatus';
import './serializedTestInspection/snGeneral/serialnumassignments/serialnumassignments';
import './serializedTestInspection/snProcess/viewDpmResults/viewDpmResults';
import './serializedTestInspection/snProcess/internalCustSerialNumRel/internalCustSerialNumRel';
import './serializedTestInspection/snModuleSetup/snParams/snParams';
import './serializedTestInspection/snModuleSetup/snProcReportType/snProcReportType';
import './serializedTestInspection/snModuleSetup/snNotificationTemplate/snNotificationTemplate';
import './nonconformance/ncadministration/ncTypeSetup/ncTypeSetup';
import './nonconformance/ncadministration/ncProcessReportType/ncProcessReportType';
import './nonconformance/ncadministration/ncReports/ncReports';
import './complaintHandling/complaintHandling';
import './ncvoid/ncvoid';
import './cavoid/cavoid';
import './transfer/transfer';
import './dashboard/dashboard';
import './auditprocess/auditprocess';
import './supplierCategory/supplierCategory';
import './codeMaintenance/codeMaintenance';
import './codeMaintenance/operationCode/operationCode';
import './codeMaintenance/specificInstruction/specificInstruction';
import './codeMaintenance/specificCriteria/specificCriteria';
import './codeMaintenance/ipCommonCriteria/ipCommonCriteria';
import './codeMaintenance/itemMaster/itemMaster';
import './auditAdministration/auditAdministration';
import './correctiveAction/correctiveAction';
import './sourceInspection/sourceInspection';
import './processMonthlyResults/processMonthlyResults';
import './supplierMaster/supplierMaster';
import './shopFloorExecution/shopFloorExecution';
import './supplierManagement/supplierManagement';
import './dashboard/dataManager/dataManager';
import './dashboard/chartWizard/chartWizard';
import './ipInspect/ipInspect';
import './fai/fai';
import './snTestInspectionTracebleConfigMaintenance/snTestInspTcMaintenance';
import './documentViewer/documentViewer';
import './traceableConfiguration/traceableConfiguration';
import tcSessionVariables from './traceableConfiguration/tcSessionVariables/tcSessionVariables';
import './traceableConfiguration/traceConfigMassDataEntry/traceConfigMassDataEntry';
import './masterData/masterData';
import './operationToCommonRelation/operationToCommonRelation';
import './partGroupToCommonRelation/partGroupToCommonRelation';
import './ipCommodityToCommonRelation/ipCommodityToCommonRelation';
import './processToCommonRelation/processToCommonRelation';
import serialAssign from './serialAssign/serialAssign';
import './codeMaintenance/dataSegment/dataSegment';
import './codeMaintenance/approvalGroup/approvalGroup';
import './workInstruction/workInstruction';
import './accessControl/accessControl';
import './accessControl/acAdministration/acProductSetup/acWorkDay/acWorkDay';
import './accessControl/acAdministration/acGeneral/massDocReassignment/massDocReassignment';
import './receivingInspection/receivingInspection';
import './receivingInspection/riReports/riWarning/riWarning';
import './codeMaintenance/dmCategory/dmCategory';
import './codeMaintenance/department/department';
import './auditAdministration/auditTypeToCommonCrit/amAuditTypeToCommonRelation';
import './auditAdministration/commodityToCommonCrit/amCommodityToCommonRelation';
import './auditAdministration/processToCommonCrit/amProcessToCommonRelation';
import './auditAdministration/partGroupToCommonCrit/amPartGroupToCommonRelation';
import './riAdministration/riParameters/riParameters.js';
import './riAdministration/riFai/riFai.js';
import './riAdministration/riCommonCriteria/riCommonCriteria';
import './riAdministration/riDefaultCriteria/riDefaultCriteria';
import './riAdministration/riSpecificCritreria/riSpecificCriteria';
import './riAdministration/riMasterRelation/riMasterRelation';
import './ipInspectAdministration/ipMasterRelation/ipMasterRelation';
import './riMaintenance/riMaintenance';
import './codeMaintenance/keyword/keyword';
import './codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate';
import './codeMaintenance/dmEscalation/dmEscalation';
import './codeMaintenance/dmVoidDocument/dmVoidDocument';
import './codeMaintenance/approvalGroup/approvalGroup';
import './codeMaintenance/dmDepartmentToApprovalRelation/dmDepartmentToApprovalRelation';
import './codeMaintenance/dmType/dmType';
import './trainingManagement/trainingManagement';
import './trainingManagement/tmProcess/tmClassScheduling/tmClassScheduling';
import './trainingManagement/tmProcess/tmPersonnelMaster/tmPersonnelMaster';
import './trainingManagement/tmProcess/tmSkillLevel/tmSkillLevel';
import './trainingManagement/tmProcess/tmPersonnelToSkillRelation/tmPersonnelToSkillRelation';
import './auditAdministration/amCommonCriteria/amCommonCriteria';
import './auditAdministration/amSpecificCriteria/amSpecificCriteria';
import './auditAdministration/auditObjectiveComments/auditObjectiveComments';
import './auditAdministration/amPassFailCode/amPassFailCode';
import './auditAdministration/amEscalation/amEscalation';
import './codeMaintenance/specificCalibration/specificCalibration';
import './codeMaintenance/commonCalibration/commonCalibration';
import './receivingInspection/riProcess/riMaintainLocByInspection/riMaintainLocByInspection';
import './receivingInspection/riProcess/riPriorityByInspection/riPriorityByInspection';
import riPriorityByPartNumber from './receivingInspection/riProcess/riPriorityByPartNumber/riPriorityByPartNumber';
import riPriorityByPoLineNumber from './receivingInspection/riProcess/riPriorityByPoLineNumber/riPriorityByPoLineNumber';
import riPriorityByProject from './receivingInspection/riProcess/riPriorityByProject/riPriorityByProject';
import riClause from './riAdministration/riClause/riClause';
import riSkipLotGeneral from './riAdministration/riSkipLotGeneral/riSkipLotGeneral';
import './ipInspectAdministration/ipGlobalParams/ipGlobalParams';
import './ipInspectAdministration/ipTypeParams/ipTypeParams';
import './ipInspectAdministration/ipDefaultCriteria/ipDefaultCriteria';
import './ipInspectAdministration/ipMaintenance/ipMaintenance';
import './ipInspectAdministration/ipMain/ipMain';
import './statisticalProcessControl/statisticalProcessControl';
//import './codeMaintenance/assetStatus/assetStatus';
import './codeMaintenance/commonCalibration/commonCalibration';
import './codeMaintenance/defaultCalibration/defaultCalibration';
import './codeMaintenance/procedureToCommonRelation/procedureToCommonRelation';
import './codeMaintenance/programToNotificationRelation/programToNotificationRelation';
import './codeMaintenance/assetInventory/assetInventory';
import './codeMaintenance/assetRepair/assetRepair';
import './codeMaintenance/gtPMSchedule/gtPMSchedule';
import './codeMaintenance/gtCertificationLetter/gtCertificationLetter';
import './codeMaintenance/gtCalibrationSchedule/gtCalibrationSchedule';
import './codeMaintenance/gtInactiveTools/gtInactiveTools';
import './codeMaintenance/gtOverdueAssets/gtOverdueAssets';
import './codeMaintenance/gtCalibrationHistory/gtCalibrationHistory';
import './codeMaintenance/gtReprintReceipts/gtReprintReceipts';
import './codeMaintenance/gtPmhistory/gtPmHistory';
import './codeMaintenance/gtAssetsCurrentlyInUse/gtAssetsCurrentlyInUse';
//import './codeMaintenance/assetFamily/assetFamily';
//import './codeMaintenance/sessionVariables/sessionVariables';
import './codeMaintenance/gtType/gtType';
//import './codeMaintenance/assetStatus/assetStatus';
//import './codeMaintenance/dmTypeEscalation/dmTypeEscalation';
import DataService from '../common/dataservice/dataService';
import error from './error/error';
import ComponentController from './components.controller';
import 'angularjs-dropdown-multiselect';
import './documentManagement/documentManagement';
import dmCategory from './codeMaintenance/dmCategory/dmCategory';
import keyword from './codeMaintenance/keyword/keyword';
import './codeMaintenance/gtMaster/gtMaster';
import './codeMaintenance/assetInventory/assetInventory';
import './codeMaintenance/assetRepair/assetRepair';
import './codeMaintenance/gtTransaction/gtTransaction';
import './codeMaintenance/gtInTransaction/gtInTransaction';
import checkInTransaction from './gageAndTool/process/transactions/checkInTransaction/checkInTransaction';
import checkOutTransaction from './gageAndTool/process/transactions/checkOutTransaction/checkOutTransaction';
import './codeMaintenance/assetTransaction/assetTransaction';
import './codeMaintenance/gtEscalation/gtEscalation';
//import './codeMaintenance/issuetoUpdate/issuetoUpdate';
import './correctiveAction/caAdministration/caCodeMaintenance/caHumanFactoryCategory/caHumanFactoryCategory';
import './codeMaintenance/mdRiskAssessmentLevel/mdRiskAssessmentLevel';
import './complaintHandling/chAdministration/chModuleSetup/chLetterType/chLetterType';
import chProcessReportType from './complaintHandling/chAdministration/chModuleSetup/chProcessReportType/chProcessReportType';
import chEscalation from './complaintHandling/chAdministration/chGeneral/chEscalation/chEscalation';
import chVoidComplaint from './complaintHandling/chAdministration/chGeneral/chVoidComplaint/chVoidComplaint';
import './complaintHandling/chAdministration/chReports/chReports';
import './codeMaintenance/dmHeaderPage/dmHeaderPage';
import './gtProcess/gtProcess';
import './workOrderTraveller/workOrderTraveller';
import './configurationInterface/configurationInterface';
//import approvalGroup from './codeMaintenance/approvalGroup/approvalGroup';
import recordToolUsage from './gageAndTool/process/transactions/recordToolUsage/recordToolUsage';
import './gageAndTool/process/gageRR/gageRR';
import issuedToUpdate from './gageAndTool/process/transactions/issuedToUpdate/issuedToUpdate';
// import './fracas/fracas';
import './accessControl/acAdministration/acGeneral/motd/motd';
import './ipInspect/ipReport/ipFai/ipFai';
import './ipInspect/ipReport/firstPassYield/firstPassYield';
import './receivingInspection/riReports/riFaiReport/riFaiReport';
import lotCertificationLetter from './receivingInspection/riReports/riLotCertificationLetter/riLotCertificationLetter';
//Module specific angular modules
import temperatureControlledMaterial from './temperatureControlledMaterial/temperatureControllerMaterial';
import caNotificationTemplate from "./correctiveAction/caAdministration/caNotificationTemplate/caNotificationTemplate";
import ncNotificationTemplate from "./nonconformance/ncAdministration/ncNotificationTemplate/ncNotificationTemplate";
import gtNotificationTemplate from "./gageAndTool/common/gtNotificationTemplate/gtNotificationTemplate";
import chNotificationTemplate from "./complaintHandling/chNotificationTemplate/chNotificationTemplate";
import dmNotificationTemplate from './documentManagement/dmNotificationTemplate/dmNotificationTemplate';
import amNotificationTemplate from './auditAdministration/amNotificationTemplate/amNotificationTemplate';
import './codeMaintenance/gtAssetHistory/gtAssetHistory';
import './advProductQuality/advProductQuality';
import './riskManagement/riskManagement';
import apqNotificationTemplate from './advProductQuality/apqAdministration/apqNotificationTemplate/apqNotificationTemplate';
import apqType from './advProductQuality/apqAdministration/moduleSetup/apqType/apqType';
import apqVoid from './codeMaintenance/apqVoid/apqVoid';
import aqpReports from './advProductQuality/apqReports/apqReports';
import apqProcessReportType from './advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportType';
import apqEscalation from './advProductQuality/apqAdministration/apqGeneral/apqEscalation/apqEscalation';
import ipSkipLot from './ipInspectAdministration/ipSkipLot/ipSkipLot';
import './sfedashboard/sfedashboard';
import './riskManagement/riskManagement';
import rskType from './riskManagement/rskAdministration/rskModuleSetup/rskType/rskType';
import rskReports from './riskManagement/rskReports/rskReports';
import rskVoid from './codeMaintenance/rskVoid/rskVoid';
import rskEscalation from './riskManagement/rskAdministration/rskGeneral/rskEscalation/rskEscalation';
import rskProcessReportType from './riskManagement/rskAdministration/rskModuleSetup/rskProcessReportType/rskProcessReportType';
import failureModeEffects from './failureModeEffects/failureModeEffects';
import fmeType from './failureModeEffects/fmeAdministration/moduleSetup/fmeType/fmeType';
import fmeReports from './failureModeEffects/fmeReports/fmeReports';
import fmeVoid from './codeMaintenance/fmeVoid/fmeVoid';
import fmeEscalation from './failureModeEffects/fmeAdministration/fmeGeneral/fmeEscalation/fmeEscalation';
import fmeProcessReportType from './failureModeEffects/fmeAdministration/moduleSetup/fmeProcessReportType/fmeProcessReportType';
import detectionControl from './codeMaintenance/detectionControl/detectionControl';
import preventionControl from './codeMaintenance/preventionControl/preventionControl';
import failureMode from './codeMaintenance/failureMode/failureMode';
import cmType from './changeManagement/cmAdministration/cmModuleSetup/cmType/cmType';
import changeManagement from './changeManagement/changeManagement';
import cmReports from './changeManagement/cmReports/cmReports';
import events from './codeMaintenance/events/events';
import logEvents from './logEvents/logEvents';
import consumableItem from './gageAndTool/consumableInventory/consumableItem/consumableItem';
import consumableInventory from './gageAndTool/consumableInventory/consumableInventory/consumableInventory';
import viewConsumableTransactions from './gageAndTool/consumableInventory/viewConsumableTransactions/viewConsumableTransactions';
import consumableTransaction from './gageAndTool/process/transactions/consumableTransaction/consumableTransaction';
import reorderPoint from './codeMaintenance/reorderPoint/reorderPoint';
import snReports from './snReports/snReports';

import './dataSegmentExport/dataSegmentExport';
import './charManagement/charManagement';
import dmViewer from './unAuthorized/dmViewer/dmViewer';
import ipLotCertificationLetter from './ipInspect/ipReport/ipLotCertificationLetter/ipLotCertificationLetter';

export default angular.module('app.components', [
    'app.nonconformance',
    'app.complainthandling',
    'app.ncvoid',
    'app.cavoid',
    'app.nctypesetup',
    'app.contracttolocationrelation',
    'app.contracttoprogramrelation',
    'app.defectlocationtodefectrelation',
    'app.nctaskplantemplate',
    'app.defecttofactoryrelation',
    'app.factorytodefectrelation',
    'app.factorytooperationrelation',
    'app.processtodefectrelation',
    'app.programtoprojectrelation',
    'app.projecttoprogramrelation',
    'app.programtoncrapprovalrelation',
    'app.projecttoncrapprovalrelation',
    'app.factorytodispositionrelation',
    'dayofweek',
    'app.ncescalation',
    'app.caescalation',
    'app.cataskplantemplate',
    'app.traceableelementtransactions',
    'app.auditprocess',
    // 'app.auditscheduling',
    'app.operationcode',
    'dashboard',
    'transfer',
    "app.suppliercategory",
    'app.codemaintenance',
    'app.auditadministration',
    'app.correctiveaction',
    'app.sourceinspection',
    'app.processmonthlyresults',
    'app.suppliermaster',
    'app.suppliermanagement',
    'ui.bootstrap',
    'dataManager',
    'chartWizard',
    'app.shopfloorexecution',
    'app.sfedashboard',
    'app.ipinspect',
    'app.fai',
    serialAssign.name,
    'app.documentviewer',
    'app.specificcriteria',
    'app.ipcommoncriteria',
    'app.masterdata',
    'app.traceableconfiguration',
    // 'app.deviceapproval',
    'app.sntestinsptcmaintenance',
    'app.operationtocommonrelation',
    'app.partgrouptocommonrelation',
    'app.ipcommoditytocommonrelation',
    'app.processtocommonrelation',
    'app.datasegment',
    'app.approvalgroup',
    'app.dmcategory',
    'app.workinstruction',
    'app.itemmaster',
    'app.ncprocessreporttype',
    'app.ncreports',
    error.name,
    'angularjs-dropdown-multiselect',
    'app.accessControl',
    'acworkday',
    'app.receivinginspection',
    'app.riskmanagement',
    'app.amaudittypetocommonrelation',
    'app.amcommoditytocommonrelation',
    'app.amprocesstocommonrelation',
    'app.ampartgrouptocommonrelation',
    'app.keyword',
    //'app.assetstatus',
    'app.amcommoncriteria',
    'app.amspecificcriteria',
    'app.auditobjectivecomments',
    'app.ampassfailcode',
    'app.amescalation',
    'app.riparameters',
    //'app.rifai.rifaiquery',
    'app.ricommoncriteria',
    'app.ridefaultcriteria',
    'app.rispecificcriteria',
    'app.rimaintainlocbyinspection',
    'app.riprioritybyinspection',
    'app.riwarning',
    riPriorityByPartNumber.name,
    riPriorityByPoLineNumber.name,
    riPriorityByProject.name,
    'app.dmtaskplantemplate',
    'app.dmescalation',
    'app.dmvoiddocument',
    'app.approvalgroup',
    riClause.name,
    'app.ipglobalparams',
    'app.iptypeparams',
    'app.ipdefaultcriteria',
    'app.ipmaintenance',
    'app.ipmain',
    'app.statisticalprocesscontrol',
    'app.trainingmanagement',
    'app.approvalgroup',
    'app.dmdepartmenttoapprovalrelation',
    'app.dmtype',
    'app.specificcalibration',
    'app.commoncalibration',
    'app.proceduretocommonrelation',
    'app.programtonotificationrelation',
    //'app.assetfamily',
    //'app.dmtypeescalation'
    'app.assetinventory',
    'app.assetrepair',
    'app.gtpmschedule',
    'app.gtcertificationletter',
    'app.gtcalibrationschedule',
    'app.gtinactivetools',
    'app.gtoverdueassets',
    'app.gtcalibrationhistory',
    'app.gtreprintreceipts',
    'app.gtpmhistory',
    'app.gtassetscurrentlyinuse',
    'app.gtassethistory',
    'app.defaultcalibration',
    'app.gttype',
    'app.documentmanagement',
    'app.gtmaster',
    'app.assetrepair',
    'app.assetinventory',
    'app.gttransaction',
    'app.gtintransaction',
    checkInTransaction.name,
    checkOutTransaction.name,
    'app.assettransaction',
    'app.gtescalation',
    //'app.issuetoupdate',
    'app.rimasterrelation',
    'app.ipmasterrelation',
    'app.rimaintenance',
    'app.chlettertype',
    'app.chreports',
    'app.cahumanfactorycategory',
    'app.mdriskassessmentlevel',
    chProcessReportType.name,
    'app.tmclassscheduling',
    'app.tmpersonnelmaster',
    'app.tmskilllevel',
    'app.tmpersonneltoskillrelation',
    chEscalation.name,
    chVoidComplaint.name,
    'app.dmheaderpage',
    'app.gtprocess',
    'workordertraveller',
    'app.massdocreassignment',
    'app.configurationInterface',
    tcSessionVariables.name,
    'app.viewdpmresults',
    'app.snparams',
    'app.snprocreporttype',
    'app.snnotificationtemplate',
    'app.traceelementstatus',
    'app.internalcustserialnumrel',
    recordToolUsage.name,
    temperatureControlledMaterial.name,
    recordToolUsage.name,
    issuedToUpdate.name,
    "app.serialnumassignments",
    "app.traceconfigmassdataentry",
    "app.gagerr",
    riSkipLotGeneral.name,
    // "app.fracas",
    ncNotificationTemplate.name,
    gtNotificationTemplate.name,
    chNotificationTemplate.name,
    dmNotificationTemplate.name,
    caNotificationTemplate.name,
    amNotificationTemplate.name,
    "app.motd",
    "app.ipfai",
    "app.firstpassyield",
    "app.rifai",
    // "rifaireport",
    "app.rifaireport",
    testInspection.name,
    'app.advproductquality',
    apqNotificationTemplate.name,
    apqType.name,
    apqVoid.name,
    aqpReports.name,
    apqProcessReportType.name,
    apqEscalation.name,
    ipSkipLot.name,
    'app.riskmanagement',
    rskType.name,
    rskEscalation.name,
    rskVoid.name,
    rskReports.name,
    rskProcessReportType.name,
    ipSkipLot.name,
    "app.datasegmentexport",
    lotCertificationLetter.name,
    'app.charmanagement',
    failureModeEffects.name,
    fmeType.name,
    fmeReports.name,
    fmeVoid.name,
    fmeEscalation.name,
    fmeProcessReportType.name,
    detectionControl.name,
    preventionControl.name,
    failureMode.name,
    cmType.name,
    changeManagement.name,
    events.name,
    dmViewer.name,
    logEvents.name,
    cmReports.name,
    consumableItem.name,
    consumableInventory.name,
    viewConsumableTransactions.name,
    consumableTransaction.name,
    reorderPoint.name,
    snReports.name,
    ipLotCertificationLetter.name
])
    .controller('ComponentController', ComponentController);
