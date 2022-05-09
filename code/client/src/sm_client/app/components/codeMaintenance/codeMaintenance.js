// LINT_TAG 668877D4707269294A03CA348CE00446055DD45421A7348DAF083321E4750602
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import messageDialogBox from '../messageDialogBox/messageDialogBox';

import codeMaintenanceComponent from './codeMaintenance.component';
import codeMaintenanceDomain from './codeMaintenance.domain';
// import capabilityCode from './capabilityCode/capabilityCode';
// import qualitativeIndicator from './qualitativeIndicator/qualitativeIndicator';
// import supplierStatus from './supplierStatus/supplierStatus';
// import supplierType from './supplierType/supplierType';
// import surveyApproval from './surveyApproval/surveyApproval';
// import specificInstruction from './specificInstruction/specificInstruction';
// import binLocation from './binLocation/binLocation';
// import causeCode from './causeCode/causeCode';
// import correctiveActionCode from './correctiveActionCode/correctiveActionCode';
// import designAuthority from './designAuthority/designAuthority';
// import defectCode from './defectCode/defectCode';
// import dispositionCode from './dispositionCode/dispositionCode';
// import defectLocation from './defectLocation/defectLocation';
// import standardClosure from './standardClosure/standardClosure';
// import standardDisposition from './standardDisposition/standardDisposition';
// import taskCode from './taskCode/taskCode';
// import complaintCode from './complaintCode/complaintCode';
// import workCenter from './workCenter/workCenter';
// import workOrderType from './workOrderType/workOrderType';
// import processCode from './processCode/processCode';
// import programCode from './programCode/programCode';
// import department from './department/department';
// import subscriptionIdentifier from './subscriptionIdentifier/subscriptionIdentifier';
// import workShift from './workShift/workShift';
// import titleOccupation from './titleOccupation/titleOccupation';
// import countryCode from './countryCode/countryCode';
import countryCode from '../../../../../dist/sm_client/app/components/codeMaintenance/countryCode/countryCode';
// import countryCode from './countryCode/countryCode';
// import recordLock from './recordLock/recordLock';
// import customerMaster from './customerMaster/customerMaster';
// import warehouse from './warehouse/warehouse';
// import factoryCode from './factoryCode/factoryCode';
// import commodityCode from './commodityCode/commodityCode';
// import locationCode from './locationCode/locationCode';
// import partGroup from './partGroup/partGroup';
// import exportLicense from './exportLicense/exportLicense';
// import exportClassification from './exportClassification/exportClassification';
// import assetStatus from './assetStatus/assetStatus';
// import keyword from './keyword/keyword';
// import mdTaskCode from './mdTaskCode/mdTaskCode';
// import changeClassification from './changeClassification/changeClassification';
// import changePriority from './changePriority/changePriority';

// //import assetStatus from './assetStatus/assetStatus';
// //import assetstatusQuery from './assetStatus/assetStatusQuery';
// import assetCategory from './assetCategory/assetCategory';
// import assetClassification from './assetClassification/assetClassification';
// import assetCriticalitycode from './assetCriticalitycode/assetCriticalitycode';
// import assetLimitation from './assetLimitation/assetLimitation';
// import federalSupplyClassification from './federalSupplyClassification/federalSupplyClassification';
// import federalSupplyCode from './federalSupplyCode/federalSupplyCode';
// import industrialSecurityClassification from './industrialSecurityClassification/industrialSecurityClassification';
// import intervalType from './intervalType/intervalType';
// import procedureCode from './procedureCode/procedureCode';
// import stockRoom from './stockRoom/stockRoom';
// import stockRoomLocation from './stockRoomLocation/stockRoomLocation';
// import repair from './repair/repair';
// import action from './action/action';
// import findingCode from './findingCode/findingCode';
// import partCriticalityCode from './partCriticalityCode/partCriticalityCode';
// import machineCode from './machineCode/machineCode';
// import manufacturer from './manufacturer/manufacturer';
// import criteriaClassification from './criteriaClassification/criteriaClassification';
// import criteriaStatus from './criteriaStatus/criteriaStatus';
// import project from './project/project';
// import standardText from './standardText/standardText';
// import inspectionLevel from './inspectionLevel/inspectionLevel';
// import sampleAdjust from './sampleAdjust/sampleAdjust';
// import sampleMethod from './sampleMethod/sampleMethod';
// import sampleMethodToSampleSize from './sampleMethodToSampleSize/sampleMethodToSampleSize';
// import costWorkType from './costWorkType/costWorkType';
// import environment from './environment/environment';
// import customerType from './customerType/customerType';
// import eventLocation from "./eventLocation/eventLocation";
// import manufacturerSite from "./manufacturerSite/manufacturerSite";
// import sourceCode from './sourceCode/sourceCode';
// import repairOrder from './repairOrder/repairOrder';
// import productGroup from './productGroup/productGroup';
// import productSubgroup from './productSubgroup/productSubgroup';
// import popupCodeSetup from './popupCodeSetup/popupCodeSetup';
// import assetFamily from './assetFamily/assetFamily';
// import sfeWorkOrderPriority from './sfeWorkOrderPriority/sfeWorkOrderPriority';
// import endUsePartModel from './endUsePartModel/endUsePartModel';
// import mdCategoryCode from './mdCategoryCode/mdCategoryCode';
// import apprReject from './apprReject/apprReject';
// import potentialAreasOfImpact from './potentialAreasOfImpact/potentialAreasOfImpact';
// import changeDisposition from './changeDisposition/changeDisposition';

import fracas from './fracas/fracas';
import 'angular-ui-sortable';

let codemaintenance = angular.module('app.codemaintenance', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    // capabilityCode.name,
    // sfeWorkOrderPriority.name,
    // qualitativeIndicator.name,
    // supplierStatus.name,
    // supplierType.name,
    // surveyApproval.name,
    // specificInstruction.name,
    // binLocation.name,
    // causeCode.name,
    // correctiveActionCode.name,
    // designAuthority.name,
    // defectCode.name,
    // dispositionCode.name,
    // defectLocation.name,
    // standardClosure.name,
    // standardDisposition.name,
    // taskCode.name,
    // complaintCode.name,
    // customerMaster.name,
    // workCenter.name,
    // workOrderType.name,
    // processCode.name,
    // programCode.name,
    // titleOccupation.name,
    // department.name,
    // subscriptionIdentifier.name,
    // workShift.name,
    countryCode.name,
    // recordLock.name,
    // warehouse.name,
    // factoryCode.name,
    // commodityCode.name,
    // locationCode.name,
    // partGroup.name,
    // exportLicense.name,
    // exportClassification.name,
    // assetStatus.name,
    // keyword.name,
    // assetCategory.name,
    // assetClassification.name,
    // assetCriticalitycode.name,
    // assetLimitation.name,
    // federalSupplyClassification.name,
    // federalSupplyCode.name,
    // industrialSecurityClassification.name,
    // intervalType.name,
    // procedureCode.name,
    // stockRoom.name,
    // stockRoomLocation.name,
    // repair.name,
    // action.name,
    // findingCode.name,
    // partCriticalityCode.name,
    // machineCode.name,
    // manufacturer.name,
    // criteriaClassification.name,
    // criteriaStatus.name,
    // project.name,
    // standardText.name,
    // inspectionLevel.name,
    // sampleAdjust.name,
    // sampleMethod.name,
    // sampleMethodToSampleSize.name,
    // costWorkType.name,
    // environment.name,
    // eventLocation.name,
    // customerType.name,
    // manufacturerSite.name,
    // sourceCode.name,
    // repairOrder.name,
    // mdTaskCode.name,
    // productGroup.name,
    // productSubgroup.name,
    // popupCodeSetup.name,
    // assetFamily.name,
    // fracas.name,
    // endUsePartModel.name,
    // mdCategoryCode.name,
    // apprReject.name,
    // potentialAreasOfImpact.name,
    // changeDisposition.name,
    // changeClassification.name,
    // changePriority.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance', {
                "abstract": true,
                "url":      '/codemaintenance',
                "template": '<codemaintenance></codemaintenance>'
            });
    })
    .directive('codemaintenance', codeMaintenanceComponent)
    .factory('codemaintenancedomain', codeMaintenanceDomain.factory);
export default codemaintenance;
