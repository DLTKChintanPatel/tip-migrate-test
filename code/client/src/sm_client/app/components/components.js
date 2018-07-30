// LINT_TAG 68C010BDB11528BF082EDC529FF8EF25FF2CEBBA18EC38E3A854C2399D1D2D81
// import '../../styles/devExTheme.css!';
import angular from 'angular';
import './nonconformance/nonconformance';
import './transfer/transfer';
import './woList/woList';
import './auditprocess/auditprocess';
import './auditscheduling/auditscheduling';
import './supplierCategory/supplierCategory';
import './codeMaintenance/codeMaintenance';
import './codeMaintenance/operationCode/operationCode';
import './codeMaintenance/specificInstruction/specificInstruction';
import './codeMaintenance/specificCriteria/specificCriteria';
import './codeMaintenance/ipCommonCriteria/ipCommonCriteria';
import './auditAdministration/auditAdministration';
import './correctiveAction/correctiveAction';
import './nonconformance/nonconformance';
import './sourceInspection/sourceInspection';
import './processMonthlyResults/processMonthlyResults';
import './supplierMaster/supplierMaster';
import './shopFloorExecution/shopFloorExecution';
import './supplierManagement/supplierManagement';
// import './deviceApproval/deviceApproval'
import './woList/dataManager/dataManager';
import './woList/chartWizard/chartWizard';
import './ipInspect/ipInspect';
import './fai/fai';
import './snTestInspectionTracebleConfigMaintenance/snTestInspTcMaintenance';
import './documentViewer/documentViewer';
import './traceableConfiguration/traceableConfiguration';
import './masterData/masterData';
import './operationToCommonRelation/operationToCommonRelation';
import './partGroupToCommonRelation/partGroupToCommonRelation';
import './ipCommodityToCommonRelation/ipCommodityToCommonRelation';
import './processToCommonRelation/processToCommonRelation';
import DataService from '../common/dataservice/dataService';
import error from './error/error';
import ComponentController from './components.controller';
import 'angularjs-dropdown-multiselect';

export default angular.module( 'app.components', [
    'app.nonconformance',
    'app.auditprocess',
    'app.auditscheduling',
    'app.operationcode',
    'woList',
    'transfer',
    "app.suppliercategory",
    'app.codemaintenance',
    'app.auditadministration',
    'app.correctiveaction',
    'app.nonconformance',
    'app.sourceinspection',
    'app.processmonthlyresults',
    'app.suppliermaster',
    'app.suppliermanagement',
    'ui.bootstrap',
    'dataManager',
    'chartWizard',
    'app.shopfloorexecution',
    'app.ipinspect',
    'app.fai',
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
    error.name,
    'angularjs-dropdown-multiselect'
] )
    .controller( 'ComponentController', ComponentController );
