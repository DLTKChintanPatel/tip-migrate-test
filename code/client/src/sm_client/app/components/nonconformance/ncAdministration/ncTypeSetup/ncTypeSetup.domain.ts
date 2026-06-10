'use strict';

import * as lodash from 'lodash';
import { Injectable } from '@angular/core';
import {EventQueueService} from 'src/sm_client/app/appEvent/event.queue.service';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { RelationTabDomainInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { NcProcessReport } from 'src/sm_client/app/common/dataservice/domain/ncProcessReport.model';
import { GDispCodes } from 'src/sm_client/app/common/dataservice/domain/gDispCodes.model';
import { GCauseCodes } from 'src/sm_client/app/common/dataservice/domain/gCauseCodes.model';
import { GDefectCodes } from 'src/sm_client/app/common/dataservice/domain/gDefectCodes.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { PopupSetupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/popupSetupResponseDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type NcTypeDomainEventTypes =
    'RECORD_CHANGED' |
    'CANCEL_DATA' |
    'NC_SHOW_HISTORY_CHANGED' |
    'UI_CONFIG_LANGUAGE_CHANGED' |
    'SAVE_CONFIGURATION';

@Injectable({
    providedIn: 'root',
  })
export class NcTypeSetupDomain extends EventQueueService<NcTypeDomainEventTypes, any> implements DomainInterface, RelationTabDomainInterface {
    dataToConvert: string[];

    recordEdited: boolean;
    newRecord: boolean;
    relationDataEdited: boolean;
    isScreenReadOnly: boolean;
    savedIsScreenReadOnly: boolean;
    isCommentsUpdated: boolean;
    comments: string
    currentRecordIndex: number;
    ncTypeListGridData: NcTypeExtDTO[];
    ncTypeGridResults: NcTypeExtDTO[];
    showHistory: boolean;
    timeOfDayWarn: boolean;

    businessUnit: string;
    gridSettings: any;
    dataGrid: any;
    ncTypeGridDataSource: TipGridDataSource<any>;
    popupCodeSetupData: PopupSetupResponseDTO;

    screenIsViewOnly: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    saveDataDisable: boolean;
    saveDataWarningModalActive: boolean;
    localizationService: LocalizationService;
    ncType: NcTypeExtDTO;
    originalNcType: NcTypeExtDTO;
    editedNcType = {};
    ncTypeNameList: string[];
    childNcTypeNameList: string[];
    edited: boolean;
    dispositionCodeList: GDispCodes[];
    processReportList: NcProcessReport[];
    causeCodeList: GCauseCodes[];
    defectCodeList: GDefectCodes[];
    disCodeList: GDispCodes[];
    allAttachmentBars: TipAttachmentBarComponent[];
    attachmentSettings: TipAttachmentSettings;
    accessType: string;

    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
       return  (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear() {
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.ncType = {};
        this.originalNcType = {};
        this.editedNcType = {};
        this.ncTypeNameList = [];
        this.childNcTypeNameList = [];
        this.edited = false;
        this.saveDataDisable = true;
        this.dispositionCodeList = [];
        this.processReportList = [];
        this.causeCodeList = [];
        this.defectCodeList = [];
        this.disCodeList = [];
        this.ncTypeGridResults = [];
        this.ncTypeListGridData = [];
        this.allAttachmentBars = [];
        this.saveDataWarningModalActive = false;
    }

    /**Call on new NC Type creation */
    setDefaults(userData) {
        this.ncType = {
            "ncTypePk":                   0,
            "typeCode":                   "",
            "typeRev":                    0,
            "typeDesc":                   "",
            "typeOrder":                  null,
            "typeAdmin":                  null,
            "typePrePopup":               0,
            "typeDisPopup":               0,
            "typePurchPopup":             0,
            "purchPopupScreen":           "C",
            "typeClsPopup":               0,
            "typeCaPopup":                0,
            "typeQePre":                  null,
            "typeQeDis":                  null,
            "typeQeAppr":                 null,
            "typeSrClass":                "P",
            "dfltApprGrpWpd":             null,
            "activatePre":                "F",
            "activateNca":                "F",
            "activateDis":                "F",
            "activateApp":                "F",
            "activateCls":                "F",
            "activateSpr":                "F",
            "dfltApprGrpWcl":             null,
            "typeSrRate":                 "F",
            "typeSpecTitle":              null,
            "revDate":                    null,
            "whoModified":                userData.loginId,
            "pnValidate":                 "O",
            "contractValidate":           "O",
            "projectValidate":            "O",
            "priorityValidate":           "O",
            "commodityValidate":          "O",
            "endusePartModelValidate":    "O",
            "lockPartFam":                "F",
            "poValidate":                 "O",
            "gtCommRefValidate":          "O",
            "lockProdGroup":              "F",
            "lockProdSubgroup":           "F",
            "lockNcReleaseNum":           "F",
            "ncReleaseValidate":          "O",
            "lockStepOrder":              "F",
            "lockSubstepOrder":           "F",
            "lockNcEndItemSn":            "F",
            "forceDefectLoc":             "F",
            "snValidate":                 "O",
            "wcValidate":                 "O",
            "woValidate":                 "O",
            "lockProjectFld":             "F",
            "lockContractFld":            "F",
            "lockCommodity":              "F",
            "lockPnRevFldGen":            "T",
            "lockPriorityFld":            "F",
            "lockDateCreFld":             "F",
            "lockBuyerFld":               "F",
            "lockProgramFld":             "F",
            "lockPnFldSpr":               "F",
            "lockPnFldGen":               "F",
            "lockPoFld":                  "F",
            "lockSupplierFld":            "F",
            "lockWorkCntrFld":            "F",
            "alwVdFromPre":               "T",
            "alwVdFromSpr":               "T",
            "alwVdFromCca":               "T",
            "alwVdFromDis":               "T",
            "alwVdFromApp":               "T",
            "alwVdFromWcl":               "T",
            "alwVdFromCls":               "T",
            "fillCcSpr":                  "F",
            "fillDisSpr":                 "F",
            "fillCcWpd":                  "F",
            "fillDisWpd":                 "F",
            "historyDuration":            0,
            "dfltSupvr":                  null,
            "forceCcPre":                 null,
            "forceDisPre":                null,
            "verifyLIC":                  null,
            "dfltApprGrpWca":             null,
            "ncrGenrateDflt":             null,
            "pventClsWOpnCa":             "F",
            "moveCcaToCls":               "F",
            "whoAssignBy":                null,
            "pcAsPlanCode":               null,
            "ncShowCcDesc":               "F",
            "ncShowCaDesc":               "F",
            "ncShowDisDesc":              "F",
            "usingCaTrace":               "F",
            "alwRvrsFromCls":             "F",
            "factryCdValidate":           "O",
            "alwVdFromNew":               "T",
            "childDocType":               null,
            "fillDefNew":                 "F",
            "fillDisNew":                 "T",
            "fillCcNew":                  "F",
            "fillDefWpd":                 "F",
            "fillDefSpr":                 "F",
            "fillCcWca":                  "F",
            "fillCaWca":                  "F",
            "fillCcWd":                   "F",
            "fillDisWd":                  "F",
            "lockNcLotQty":               "F",
            "multiSnCls":                 "F",
            "autoProcessCls":             "F",
            "restrictCls":                "F",
            "dfltApprGrpWd":              null,
            "rvrsCmntPrmpt":              "F",
            "useCcToTypeRel":             "F",
            "useFactoryToDef":            "F",
            "frcCmpltPrePop":             "F",
            "frcCmpltCaPop":              "F",
            "frcCmpltDisPop":             "F",
            "frcCmpltClsPop":             "F",
            "forceDefectQty":             "F",
            "frcCmpltNewPop":             "F",
            "typeIdnPopup":                0,
            "frcCmpltIdnPop":             "F",
            "frcDsplyIdnPop":             "F",
            "frcDsplyPrePop":             "F",
            "frcDsplyCaPop":              "F",
            "frcDsplyDisPop":             "F",
            "frcDsplyClsPop":             "F",
            "useFctryStdDsp":             "F",
            "mfgValidate":                "O",
            "lockMfgFld":                 "F",
            "escNotifyNew":               null,
            "escOverdueNew":              null,
            "escNotifySpr":               null,
            "escOverdueSpr":              null,
            "escNotifyWca":               null,
            "escOverdueWca":              null,
            "escNotifyWpd":               null,
            "escOverdueWpd":              null,
            "escNotifyWd":                null,
            "escOverdueWd":               null,
            "escNotifyWa":                null,
            "escOverdueWa":               null,
            "escNotifyWcl":               null,
            "escOverdueWcl":              null,
            "reasCmntPrmpt":              "F",
            "operValidate":               "O",
            "lockOperFld":                "F",
            "ncShowDefDesc":              "F",
            "lockPlannerFld":             "F",
            "appliesToAm":                "T",
            "appliesToCa":                "T",
            "appliesToGt":                "T",
            "appliesToIp":                "T",
            "appliesToNc":                "T",
            "appliesToRi":                "F",
            "appliesToSn":                "T",
            "appliesToSpc":               "T",
            "appliesToSfeIp":             "F",
            "appliesToSfeSn":             "F",
            "appliesToShopFloor":         "F",
            "programValidate":            "O",
            "printIdnPop":                "F",
            "printPrePop":                "F",
            "printCaPop":                 "F",
            "printDisPop":                "F",
            "printClsPop":                "F",
            "printPurPop":                "F",
            "printLabels":                "F",
            "processValidate":            "O",
            "lockProcessFld":             "F",
            "useDefToTypRel":             "F",
            "useDisToTypRel":             "F",
            "useSerialFromSn":            "T",
            "locationValidate":           "O",
            "lockLocationFld":            "F",
            "businessUnit":               userData.businessUnit,
            "allowZeroSplit":             "F",
            "useDefectLocRel":            "F",
            "fillDefLocNew":              "F",
            "fillDefLocWpd":              "F",
            "fillDefLocSpr":              "F",
            "defLocValidate":             "O",
            "lockDefLocFld":              "F",
            "dispPnValidate":             "O",
            "lockDispPnFld":              "F",
            "forceNcSummary":             "F",
            "appliesToCh":                "T",
            "srUseNcTypeStatus":          "WCL",
            "srCauseCodeUsedFromTab":     "D",
            "customerNumberValidate":     "O",
            "lockCustomerNumber":         "F",
            "customerNameValidate":       "O",
            "lockCustomerName":           "F",
            "resetEscIfReassign":         "F",
            "appliesToMultipleNc":        "F",
            "useContractToLocation":      "F",
            "useContractToProgram":       "F",
            "appliesToMassProcess":       "F",
            "appliesToMassReverse":       "F",
            "appliesToExternal":          "T",
            "autoAssignAuthorSpr":        "F",
            "autoAssignAuthorWca":        "F",
            "autoAssignAuthorWpd":        "F",
            "autoAssignAuthorWd":         "F",
            "autoAssignAuthorWa":         "F",
            "autoAssignAuthorWcl":        "F",
            "alwChargeSupplierCauseCode": "F",
            "buyerValidate":              "O",
            "plannerValidate":            "O",
            "drawingNumValidate":         "O",
            "drawingRevValidate":         "O",
            "lotNumValidate":             "O",
            "enditemSnValidate":          "O",
            "supplierPartValidate":       "O",
            "forceSerialUse":             "T",
            "unlockWoFromSn":             "F",
            "editDefectOnCreateTab":      "F",
            "editCauseOnCreateTab":       "F",
            "editDispOnCreateTab":        "F",
            "editCauseOnCauseTab":        "F",
            "editCauseDescOnCauseTab":    "F",
            "editCauseOnDispTab":         "F",
            "editDispOnDispTab":          "F",
            "editDispInstOnDispTab":      "F",
            "commentsMtsn":               0,
            "attachmentGrp":              0,
            "forceCompletedRouteSteps":   "F",
            "lockDueDate":                "F",
            "useFactoryToOperation":      "F",
            "editSupplierWoReverse":      "F",
            "useTypeToCaTypeRel":         "F",
            "editNcDescOnCreateTab":      "F",
            "forceProcessPre":            null,
            "fillPcNew":                  "F",
            "fillPcWpd":                  "F",
            "fillPcSpr":                  "F",
            "editProcessOnCreateTab":     "F",
            "forceCostOfQuality":         "F",
            "poNumberValidate":           "O",
            "lockPoLineFld":              "F",
            "notifyPriorSnPnUsage":       "F",
            "dfltSupvrCc":                null,
            "dfltApprGrpWcaCc":           null,
            "dfltApprGrpWpdCc":           null,
            "dfltApprGrpWdCc":            null,
            "dfltApprGrpWclCc":           null,
            "enablePartCostEvaluation":   "F",
            "requireScrapCaAtStatus":     "NEW",
            "pieceCostUsed":              "TP",
            "partCost":                   null,
            "appliesToSampling":          "F",
            "appliesToPs":                "T",
            "validateFracasIdentifier":   "O",
            "useProjectToProgram":        "F",
            "mustEnterNonconformDesc":    "N",
            "editPopupWoReverseId":       "F",
            "editPopupWoReverseWpd":      "F",
            "editPopupWoReverseWca":      "F",
            "editPopupWoReverseWd":       "F",
            "editNcPriorityWoReverse":    "F",
            "editCaOnCauseTab":           "F",
            "editCaDescOnCauseTab":       "F",
            "autoAssignBuyerSpr":         "F",
            "autoAssignBuyerWca":         "F",
            "autoAssignBuyerWpd":         "F",
            "autoAssignBuyerWd":          "F",
            "autoAssignBuyerWa":          "F",
            "autoAssignBuyerWcl":         "F",
            "autoAssignPlannerSpr":       "F",
            "autoAssignPlannerWca":       "F",
            "autoAssignPlannerWpd":       "F",
            "autoAssignPlannerWd":        "F",
            "autoAssignPlannerWa":        "F",
            "autoAssignPlannerWcl":       "F",
            "allowCaAssociation":         "F",
            "editFactoryWoReverse":       "F",
            "allowConfigUpdateRr":        "F",
            "allowConfigUpdateNew":       "F",
            "allowConfigUpdateWd":        "F",
            "allowConfigUpdateWcl":       "F",
            "allowPopupPrinting":         "T",
            "lockSiteCode":               "F",
            "editProcessCodeWoReverse":   "F",
            "activateTaskPlanningDis":    "F",
            "siteCodeValidate":           "O",
            "heatCodeValidate":           "O",
            "traceCodeValidate":          "O",
            "custNcNumberValidate":       "O",
            "failureChainValidate":       "O",
            "refDocValidate":             "O",
            "appliesToDm":                "T",
            "forceReassignComment":       "F",
            "forceReverseComment":        "F",
            "forceLotCode":               "F",
            "forcePartRevision":          "F",
            "allowPortalViewWoCause":     "F",
            "useDefaultIdent":            "T",
            "partCriticalityValidate":    "O",
            "lockPartCriticality":        "F",
            "useProcessToDefect":         "F",
            "reqTaskActionDueDate":       "T",
            "statusForTaskEmail":         "P",
            "sendTaskEmailAssigned":      "T",
            "sendTaskEmailApproved":      "F",
            "sendTaskEmailPrior":         "F",
            "taskEscNotify":              null,
            "taskEscOverdue":             null,
            "mustEnterClosureComment":    "N",
            "classKNcType":               "F",
            "mustEnterTaskResults":       "N",
            "partFamilyValidate":         "O",
            "useRefdesigCompFromBom":     "F",
            "lockWorkSupervisorFld":      "F",
            "workSupervisorValidate":     "O",
            "promptForTraceability":      "T",
            "excessiveReworkNcType":      "F",
            "excessiveDeliddingNcType":   "F",
            "forceInspectQty":            "F",
            "preventDispUseIfRework":     "N",
            "physicalAccountability":     "F",
            "prevCloseNotCheckedIn":      "N",
            "allowConfigUpdateWo":        "F",
            "manPartNumValidate":         "O",
            "productGroupValidate":       "O",
            "productSubGroupValidate":    "O",
            "autofillNcdescWithSummary":  "F",
            "autoAssignTaskplanWcl":      "F",
            "allowMultipleWorkOrders":    "F",
            "allowMultipleReceivers":     "F",
            "useProgramToProject":        "F",
            "assignAuthorAfterTaskplan":  "F",
            "mslLevelValidate":           "O",
            "unitOfMeasureValidate":      "O",
            "salesOrdNumValidate":        "O",
            "salesOrdLineNumValidate":    "O",
            "notifyAuthorWhenCls":        "F",
            "forceReferenceDoc":          "F",
            "forceDrawingNum":            "F",
            "forceDrawingRev":            "F",
            "forceMatchingPart":          "N",
            "autoCloseAfterTaskPlan":     "F",
            "activateGtFieldSection":     "F",
            "gageValidate":               "O",
            "lockGageCode":               "F",
            "forceReferenceDesig":        "F",
            "requireRefDesig":            "F",
            "editProgramCodeWoReverse":   "F",
            "restrictTaskComplete":       "F",
            "reqAssignBeforeComplete":    "N",
            "applyTaskPlanToEntireNc":    "F",
            "applyWclComntToEntireNc":    "F",
            "invokeTraceControl":         "N",
            "activateMultiWoSnInt":       "F",
            "adjustNcQtyToWoQty":         "F",
            "autoAllocateWoSn":           "F",
            "activateMultiRecTraceInt":   "F",
            "adjustNcQtyToRiQty":         "F",
            "autoAllocateRiSnTrace":      "F",
            "activateParallelEmails":     "F",
            "bypassStatusWa":             "F",
            "consolidateTaskPlan":        "F",
            "allowMultiIpPopulate":       "F",
            "manageNcApprovedDevice":     "F",
            "editDefectLocOnCreateTab":   "F",
            "autoAllocateSnAtWcl":        "T",
            "stepOrderValidate":          "O",
            "stepOrderSubValidate":       "O",
            "mustEnterInvestigation":     "N",
            "editInvestOnCreateTab":      "F",
            "editInvestOnDispTab":        "F",
            "editLocationCodeWoReverse":  "F",
            "editDateDueWoReverse":       "F",
            "editCustomerWoReverse":      "F",
            "editOwnerWoReverse":         "F",
            "enableApprovalRelation":     "F",
            "enableNcHold":               "F",
            "activateOutboundWorkflow":   "F",
            "activateDispositionManager": "F",
            "dfltDispMngDispCode":        null,
            "dispSnValidate":             "O",
            "lockDispSnFld":              "F",
            "dispRefDesigValidate":       "O",
            "subtierSupplierValidate":    "N",
            "validateRouting":            "N",
            "requireStepOrder":           "F",
            "requireStepOrderSub":        "F",
            "filterOpcodeFindForm":       "F",
            "splitNcWithTaskPlan":        "P",
            "binLocationValidate":        "O",
            "suppressMrpDispUpdates":     "F",
            "validateOnSubassyAppliesTo": "B",
            "rNmbrValidate":              "O",
            "isCommentRevised":           "F",
            "isAttachmentModified":       "F",
            "commentText":                "",
            "useEmailForNc":              userData.businessUnitObj.useEmailForNc,
            "notiTempltWarnUser":         'Default NC Escalation Template',
            "notiTempltEscalation":       'Default NC Escalation Template',
            "notiTempltAssigned":         'Default NC Escalation Template',
            "notiTempltApproved":         'Default NC Escalation Template',
            "notiTempltTaskCompleted":    'Default NC Escalation Template',
            "notiTempltReassigned":       'Default NC Notification Template',
            "ownerValidate":              "O",
            "discrepancyDesc":            null,
            "dispositionDesc":            null,
            "editReportableOnDispTab":    "F",
            "validateResponsibleUser":    "O",
            "useLocationFactoryRel":      "F",
            "useLocationWorkCenterRel":   "F",
            "validateAssignedToDueDateWd": "F",
            "validateAssignedToDueDateWcl": "F",
            "dfltCustomerReportableVal" : "T",
            "forceCustNcNum": "F",
            "forceSalesOrderNum": "F",
            "forceSalesOrderLineNum": "F",
            "forceEndItemSn": "F",
            "requireCommentOnDateExtended": "F",
            "reqApprRejectReason":          "N",
            "reqApprRejectComment":         "N"
        };
        this.originalNcType = {};
    }

    setNcType( ncType ) {
        this.ncType = ncType;
        this.originalNcType = lodash.cloneDeep( ncType );
        this.editedNcType = {};
        this.edited = false;
        this.saveDataDisable = true;
    }

    resetNcType(userData) {
        if (this.originalNcType.typeCode != null) {
            this.ncType = lodash.cloneDeep(this.originalNcType);
        } else {
            this.setDefaults(userData);
        }
        this.editedNcType = {};
        this.edited = false;
        this.saveDataDisable = true;
    }
    //used to set message on save
    setEditedNcType(param, value) {
        this.editedNcType[param] = value;
        this.edited = true;
        this.saveDataDisable = false;
        switch (param) {
            case "appliesToIp":
                if (value == "F") {
                    this.editedNcType["appliesToSfeIp"] = "F";
                    this.ncType.appliesToSfeIp = "F";
                }
                break;
            case "appliesToSn":
                if (value == "F") {
                    this.editedNcType["appliesToSfeSn"] = "F";
                    this.ncType.appliesToSfeSn = "F";
                }
                break;
            default:
                break;
        }
    }

    setNcTypeAndEditedType(param, value) {
        this.ncType[param] = value;
        this.setEditedNcType(param, value);
    }

    //if a param change needs to be called outside the current controller, the method is extended here.
    //ex: "activation/general activation -- WCL - waiting close" disables activation/auto-assign/task plan,
    //which in turn alters assignAuthorAfterTaskplan in activation/generalActivation
    autoAssignTaskplanWclEdit() {
        if (this.ncType.autoAssignTaskplanWcl == 'F' && this.ncType.assignAuthorAfterTaskplan == 'T') {
            this.setNcTypeAndEditedType('assignAuthorAfterTaskplan', 'F');
        }
    }

    getSaveNcTypeReqDto() {
        let ncTypeReq = {};
        ncTypeReq["ncTypePk"] = this.ncType.ncTypePk ? this.ncType.ncTypePk : 0;
        ncTypeReq["typeCode"] = this.ncType.typeCode;
        ncTypeReq["typeRev"] = this.ncType.typeRev;
        ncTypeReq["businessUnit"] = this.ncType.businessUnit;
        for (let prop in this.ncType) {
            // if (this.ncType[prop] != this.originalNcType[prop] ) {
            ncTypeReq[prop] = this.ncType[prop];
            // }
        }
        let params = {
            "ncType":    ncTypeReq,
            "newNcType": ncTypeReq["ncTypePk"] ? false : true
        };
        return params;
    }

    saveNcTypeCallback( savedNcType, newNcType ) {
        this.ncType = savedNcType;
        if ( !newNcType ) {
            this.ncTypeListGridData[this.currentRecordIndex] = savedNcType;
        } else {
            this.ncTypeListGridData.push( savedNcType );
            this.currentRecordIndex = this.ncTypeListGridData.length - 1;
        }
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
    }

    createMapSource() {
        this.ncTypeGridDataSource.refreshMapSource();
    }

    getOriginalGridData() {
        return this.ncTypeListGridData;
    }

    getCurrentNcTypeGridResults() {
        return this.ncTypeGridResults;
    }

    getCurrentSelectedRecord() {
        return this.ncType;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: any[]) {
        this.ncTypeListGridData = originalGridData;
    }

    setCurrentNcTypeGridResults(currentNcTypeGridResults: any[]) {
        this.ncTypeGridResults = currentNcTypeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any) {
        this.ncType = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}
