import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import { RelationTabDomainInterface } from "src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { GtTypeExt } from "src/sm_client/app/common/dataservice/domain/gtTypeExt.model";
import { GtType } from "src/sm_client/app/common/dataservice/domain/gtType.model";
import { dateToFrmtDateYyyyMmDd } from "src/sm_client/app/utils/dateUtils";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type NcTypeDomainEventTypes = 
    'SELECTED_ROW_CHANGED' |
    'CANCEL_DATA' |
    'RECORD_CHANGED' |
    'UI_CONFIG_LANGUAGE_CHANGED' |
    'SAVE_CONFIGURATION';

export interface ExtendedGtType extends Omit<GtType, "revisionDate"> {
    revisionDate?: string|Date;
    requireCompleteCmRecord?: string;
    isAttachmentModified?: string;
    commentsTextEdited?: boolean;
    commentsText?: string;
    certReportTextEdited?: boolean;
    certReportText?: string;
    gtTypeExt?: GtTypeExt
}

@Injectable({
    providedIn: 'root',
  })
export class GtTypeDomain extends EventQueueService<NcTypeDomainEventTypes, any> implements DomainInterface, RelationTabDomainInterface {
    businessUnit: string;
    userData: any;
    screenIsViewOnly: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    saveDataDisable: boolean;
    localizationService: LocalizationService;
    gtType: ExtendedGtType;
    editedGTType: ExtendedGtType;
    edited: boolean;
    originalGridData: ExtendedGtType[];
    gtTypeListGridData: ExtendedGtType[];
    validNotificationTemplate: boolean;
    allAttachmentBarComponent: TipAttachmentBarComponent[];
    allAttachmentSettings: TipAttachmentSettings[];
    saveDataWarningModalActive: boolean;
    relationDataEdited: boolean;
    gtTypeOriginal: ExtendedGtType;
    currentRecordIndex: number;
    accessType: string;
    rptHeaderList: string[];
    gridSettings: any;
    toolFamilyList: string[];
    
    constructor() {
        super();
        this.clear();
    }
    
    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear(): void {
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.gtType = {};
        this.editedGTType = {};
        this.edited = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gtTypeListGridData = [];
        this.validNotificationTemplate = true;
        this.allAttachmentBarComponent = [];
        this.allAttachmentSettings = [];
        this.saveDataWarningModalActive = false;
        this.currentRecordIndex = -1;
        this.rptHeaderList = [];
    }
    
    /**Call on new DM Type creation */
    setDefaults(userData: any): void {
        this.gtType = {
            "activateApp":                "T",
            "activateCls":                "T",
            "activateDis":                "F",
            "activateDispositionManager": "F",
            "activateGtFieldSection":     "F",
            "activateMultiRecTraceInt":   "F",
            "activateMultiWoSnInt":       "F",
            "activateNca":                "F",
            "activateOutboundWorkflow":   "F",
            "activateParallelEmails":     "F",
            "activatePre":                "F",
            "activateSpr":                "F",
            "woValidate":                 "O",
            "activateTaskPlanningDis":    "F",
            "adjustNcQtyToRiQty":         "F",
            "adjustNcQtyToWoQty":         "F",
            "allowCaAssociation":         "F",
            "allowConfigUpdateNew":       "F",
            "allowConfigUpdateRr":        "F",
            "allowConfigUpdateWcl":       "F",
            "allowConfigUpdateWd":        "F",
            "allowConfigUpdateWo":        "F",
            "allowModDtTaken":            "T",
            "allowMultiIpPopulate":       "F",
            "allowMultipleReceivers":     "F",
            "allowMultipleWorkOrders":    "F",
            "allowPopupPrinting":         "T",
            "allowPortalViewWoCause":     "F",
            "allowZeroSplit":             "F",
            "alwChargeSupplierCauseCode": "F",
            "alwRvrsFromCls":             "F",
            "alwVdFromApp":               "T",
            "alwVdFromCca":               "T",
            "alwVdFromCls":               "T",
            "alwVdFromDis":               "T",
            "alwVdFromNew":               "T",
            "alwVdFromPre":               "T",
            "alwVdFromSpr":               "T",
            "alwVdFromWcl":               "T",
            "appliesToAm":                "T",
            "appliesToCa":                "T",
            "appliesToCh":                "T",
            "appliesToDm":                "T",
            "appliesToExternal":          "T",
            "appliesToGt":                "T",
            "appliesToIp":                "T",
            "appliesToMassProcess":       "F",
            "appliesToMassReverse":       "F",
            "appliesToMultipleNc":        "F",
            "appliesToNc":                "T",
            "appliesToPs":                "T",
            "appliesToRi":                "F",
            "appliesToSampling":          "F",
            "appliesToSn":                "T",
            "appliesToSpc":               "T",
            "applyTaskPlanToEntireNc":    "F",
            "applyWclComntToEntireNc":    "F",
            "assignAuthorAfterTaskplan":  "F",
            "attachmentGrp":              0,
            "autoAllocateRiSnTrace":      "F",
            "autoAllocateSnAtWcl":        "T",
            "autoAllocateWoSn":           "F",
            "autoAssignAuthorSpr":        "F",
            "autoAssignAuthorWa":         "F",
            "autoAssignAuthorWca":        "F",
            "autoAssignAuthorWcl":        "F",
            "autoAssignAuthorWd":         "F",
            "autoAssignAuthorWpd":        "F",
            "autoAssignBuyerSpr":         "F",
            "autoAssignBuyerWa":          "F",
            "autoAssignBuyerWca":         "F",
            "autoAssignBuyerWcl":         "F",
            "autoAssignBuyerWd":          "F",
            "autoAssignBuyerWpd":         "F",
            "autoAssignPlannerSpr":       "F",
            "autoAssignPlannerWa":        "F",
            "autoAssignPlannerWca":       "F",
            "autoAssignPlannerWcl":       "F",
            "autoAssignPlannerWd":        "F",
            "autoAssignPlannerWpd":       "F",
            "autoAssignTaskplanWcl":      "F",
            "autoCloseAfterTaskPlan":     "F",
            "autoProcessCls":             "F",
            "autofillNcdescWithSummary":  "F",
            "binLocationValidate":        "O",
            "businessUnit":               userData.businessUnit,
            "buyerValidate":              "O",
            "bypassStatusWa":             "F",
            "calDueBfCkOut":              "P",
            "calDueConfig":               "T",
            "calDueOnCkIn":               "F",
            "calLabelPrint":              "F",
            "calScreenDesc":              "Calibration / PM",
            "calStdValidate":             "O",
            "categoryValidate":           "O",
            "calcCalibFreqEndOfMonth":    "F",
            "ccAlternateLocationContact": "T",
            "ccPrimaryLocationContact":   "T",
            "ccSecondaryLocationContact": "T",
            "certificateReq":             "N",
            "childDocType":               null,
            "chkOutCustIfCalFail":        "T",
            "chkOutCustomerCalDue":       "N",
            "chkOutCustomerPmDue":        "N",
            "chkOutIfCalFail":            "T",
            "chkOutVCaldue":              "N",
            "chkOutVIfCalFail":           "T",
            "chkOutVPmdue":               "N",
            "classKGTType":               "F",
            "clearCalEscDue":             "F",
            "clearTransEscDue":           "F",
            "commentText":                "",
            "commentsMtsn":               0,
            "completedByValidate":        "O",
            "consolidateTaskPlan":        "F",
            "contractValidate":           "O",
            "defaultStockRoom":           "O",
            "custNcNumberValidate":       "O",
            "customerNumberValidate":     "O",
            "defLocValidate":             "O",
            "locValidate":                "O",
            "repairValidate":             "O",
            "supValidate":                "O",
            "issuedToValidate":           "O",
            "dfltApprGrpWca":             null,
            "dfltApprGrpWcaCc":           null,
            "dfltApprGrpWcl":             null,
            "dfltApprGrpWclCc":           null,
            "dfltApprGrpWd":              null,
            "dfltApprGrpWdCc":            null,
            "dfltApprGrpWpd":             null,
            "dfltApprGrpWpdCc":           null,
            "dfltDispMngDispCode":        null,
            "dfltSupvr":                  null,
            "dfltSupvrCc":                null,
            "dispPnValidate":             "O",
            "dispRefDesigValidate":       "O",
            "dispSnValidate":             "O",
            "drawingNumValidate":         "O",
            "drawingRevValidate":         "O",
            "editCaDescOnCauseTab":       "F",
            "editCaOnCauseTab":           "F",
            "editCalEmployee":            "F",
            "editCauseDescOnCauseTab":    "F",
            "editCauseOnCauseTab":        "F",
            "editCauseOnCreateTab":       "F",
            "editCauseOnDispTab":         "F",
            "editCompleteDate":           "F",
            "editContract":               "F",
            "employeeValidate":           "O",
            "editDefectLocOnCreateTab":   "F",
            "editDefectOnCreateTab":      "F",
            "editDispInstOnDispTab":      "F",
            "editDispOnCreateTab":        "F",
            "editDispOnDispTab":          "F",
            "editFactoryWoReverse":       "F",
            "editInvestOnCreateTab":      "F",
            "editInvestOnDispTab":        "F",
            "editLocationCodeWoReverse":  "F",
            "editNcDescOnCreateTab":      "F",
            "editNcPriorityWoReverse":    "F",
            "editPopupWoReverseId":       "F",
            "editPopupWoReverseWca":      "F",
            "editPopupWoReverseWd":       "F",
            "editPopupWoReverseWpd":      "F",
            "editProcessCodeWoReverse":   "F",
            "editProcessOnCreateTab":     "F",
            "editProgramCodeWoReverse":   "F",
            "editProject":                "F",
            "editSupplierWoReverse":      "F",
            "employeeValidateTrans":      "T",
            "enableApprovalRelation":     "F",
            "enableNcHold":               "F",
            "enablePartCostEvaluation":   "F",
            "enditemSnValidate":          "O",
            "escNotifyNew":               null,
            "escNotifySpr":               null,
            "escNotifyWa":                null,
            "escNotifyWca":               null,
            "escNotifyWcl":               null,
            "escNotifyWd":                null,
            "escNotifyWpd":               null,
            "escOverdueNew":              null,
            "escOverdueSpr":              null,
            "escOverdueWa":               null,
            "escOverdueWca":              null,
            "escOverdueWcl":              null,
            "escOverdueWd":               null,
            "escOverdueWpd":              null,
            "excessiveDeliddingGTType":   "F",
            "excessiveReworkGTType":      "F",
            "excludeManufacturerSn":      "T",
            "factryCdValidate":           "O",
            "failureChainValidate":       "O",
            "fedSupplyClassValidate":     "O",
            "fedSupplyCodeValidate":      "O",
            "fillCaWca":                  "F",
            "fillCcNew":                  "F",
            "fillCcSpr":                  "F",
            "fillCcWca":                  "F",
            "fillCcWd":                   "F",
            "fillCcWpd":                  "F",
            "fillDefLocNew":              "F",
            "fillDefLocSpr":              "F",
            "fillDefLocWpd":              "F",
            "fillDefNew":                 "F",
            "fillDefSpr":                 "F",
            "fillDefWpd":                 "F",
            "fillDisNew":                 "T",
            "fillDisSpr":                 "F",
            "fillDisWd":                  "F",
            "fillDisWpd":                 "F",
            "fillPcNew":                  "F",
            "fillPcSpr":                  "F",
            "fillPcWpd":                  "F",
            "filterOpcodeFindForm":       "F",
            "forceAutoSequenceUse":       0,
            "forceCcPre":                 null,
            "forceCompletedRouteSteps":   "F",
            "forceCostOfQuality":         "F",
            "forceDefectQty":             "F",
            "forceDisPre":                null,
            "forceDrawingNum":            "F",
            "forceDrawingRev":            "F",
            "forceInspectQty":            "F",
            "forceLotCode":               "F",
            "forceMatchingPart":          "N",
            "forceNcSummary":             "F",
            "forcePartRevision":          "F",
            "forceProcessPre":            null,
            "forceReassignComment":       "F",
            "forceReferenceDesig":        "F",
            "forceReferenceDoc":          "F",
            "forceReverseComment":        "F",
            "forceSerialUse":             "T",
            "frcCmpltCaPop":              "F",
            "frcCmpltClsPop":             "F",
            "frcCmpltDisPop":             "F",
            "frcCmpltIdnPop":             "F",
            "frcCmpltNewPop":             "F",
            "frcCmpltPrePop":             "F",
            "frcDsplyCaPop":              "F",
            "frcDsplyClsPop":             "F",
            "frcDsplyDisPop":             "F",
            "frcDsplyIdnPop":             "F",
            "frcDsplyPrePop":             "F",
            "gageValidate":               "O",
            "gtTypePk":                   0,
            "heatCodeValidate":           "O",
            "hidePropertyRecordTab":      "F",
            "historyDuration":            0,
            "invokeTraceControl":         "N",
            "isAttachmentModified":       "F",
            "commentsTextEdited":         false,
            "locationValidate":           "O",
            "lockBuyerFld":               "F",
            "lockCalDueInSup":            "F",
            "lockCalDueMaint":            "F",
            "lockCalDueRslt":             "F",
            "lockCalStartdate":           "F",
            "lockContractFld":            "F",
            "lockCustomerNumber":         "F",
            "lockDateCreFld":             "F",
            "lockDefLocFld":              "F",
            "lockDispPnFld":              "F",
            "lockDispSnFld":              "F",
            "lockDueDate":                "F",
            "lockGageCode":               "F",
            "lockInDateCompleted":        "T",
            "lockLocationFld":            "F",
            "lockMfgFld":                 "F",
            "lockNcLotQty":               "F",
            "lockNextCalDate":            "F",
            "lockOperFld":                "F",
            "lockPartCriticality":        "F",
            "lockPlannerFld":             "F",
            "lockPnFldGen":               "F",
            "lockPnFldSpr":               "F",
            "lockPoFld":                  "F",
            "lockPoLineFld":              "F",
            "lockPriorityFld":            "F",
            "lockProcessFld":             "F",
            "lockProgramFld":             "F",
            "lockProjectFld":             "F",
            "lockSiteCode":               "F",
            "lockSupplierFld":            "F",
            "lockWorkCntrFld":            "F",
            "lockWorkSupervisorFld":      "F",
            "lotNumValidate":             "O",
            "maintScreen":                "0",
            "manPartNumValidate":         "O",
            "manageNcApprovedDevice":     "F",
            "manufacturerValidate":       "O",
            "poValidate":                 "O",
            "mfgValidate":                "O",
            "moveCcaToCls":               "F",
            "mslLevelValidate":           "O",
            "multiSnCls":                 "F",
            "mustEnterClosureComment":    "N",
            "mustEnterInvestigation":     "N",
            "mustEnterNonconformDesc":    "N",
            "mustEnterTaskResults":       "N",
            "ncShowCaDesc":               "F",
            "ncShowCcDesc":               "F",
            "ncShowDefDesc":              "F",
            "ncShowDisDesc":              "F",
            "ncrGenrateDflt":             null,
            "notifyAuthorWhenCls":        "F",
            "notifyPriorSnPnUsage":       "F",
            "operValidate":               "O",
            "partCost":                   null,
            "partCriticalityValidate":    "O",
            "partFamilyValidate":         "O",
            "pcAsPlanCode":               null,
            "physicalAccountability":     "F",
            "pieceCostUsed":              "TP",
            "plannerValidate":            "O",
            "pmDueBfCkOut":               "N",
            "pmDueOnCkIn":                "T",
            "pnValidate":                 "O",
            "poNumberValidate":           "O",
            "prevCloseNotCheckedIn":      "N",
            "preventDispUseIfRework":     "N",
            "printCaPop":                 "F",
            "printClsPop":                "F",
            "printDisPop":                "F",
            "printIdnPop":                "F",
            "printLabels":                "F",
            "printPrePop":                "F",
            "printPurPop":                "F",
            "priorityValidate":           "O",
            "procedureValidate":          "O",
            "processValidate":            "O",
            "productGroupValidate":       "O",
            "productSubGroupValidate":    "O",
            "programValidate":            "O",
            "projectValidate":            "O",
            "promptForTraceability":      "T",
            "purchPopupScreen":           "C",
            "pventClsWOpnCa":             "F",
            "rNmbrValidate":              "O",
            "reasCmntPrmpt":              "F",
            "refDocValidate":             "O",
            "reqAssignBeforeComplete":    "N",
            "reqNcCalComplete":           "T",
            "reqNcClsCalComplete":        "T",
            "reqPassFail":                "P",
            "reqResultText":              "N",
            "reqTaskActionDueDate":       "T",
            "requireScrapCaAtStatus":     "NEW",
            "requireStepOrder":           "F",
            "requireStepOrderSub":        "F",
            "resetEscIfReassign":         "F",
            "restrictCls":                "F",
            "restrictTaskComplete":       "F",
            "revDate":                    null,
            "rvrsCmntPrmpt":              "F",
            "salesOrdLineNumValidate":    "O",
            "salesOrdNumValidate":        "O",
            "sendProgramNotification":    "F",
            "sendTaskEmailApproved":      "F",
            "sendTaskEmailAssigned":      "T",
            "sendTaskEmailPrior":         "F",
            "sendWarnDirectToEscid":      "F",
            "siteCodeValidate":           "O",
            "snValidate":                 "O",
            "splitNcWithTaskPlan":        "P",
            "srCauseCodeUsedFromTab":     "D",
            "srUseGTTypeStatus":          "WCL",
            "statusForTaskEmail":         "P",
            "statusRequired":             "T",
            "statusValidate":             "F",
            "stepOrderSubValidate":       "O",
            "stepOrderValidate":          "O",
            "subtierSupplierValidate":    "N",
            "supplierPartValidate":       "O",
            "suppressMrpDispUpdates":     "F",
            "taskEscNotify":              null,
            "taskEscOverdue":             null,
            "toolFamily":                 "F",
            "toolFamilyValidate":         "F",
            "toolMfgOnly":                "F",
            "toolNumIndex":               0,
            "calDueReq":                  "N",
            "toolClassValidate":          "O",
            "allowNullDateOfReturn":      "F",
            "alwPartialTstStationTrans":  "P",
            "alwRecToolIfCalFail":        "T",
            "manageCalibByStatus":        "N",
            "alwChkoutLtZero":            "M",
            "autoSequenceToolnumbers":    "F",
            "calculateToolUsage":         "I",
            "calDueOnRecalcStatus":       "F",
            "promptPasswd":               "F",
            "toolNumPrefix":              "",
            "toolNumbersEntered":         "N",
            "traceCodeValidate":          "O",
            "transOutCaldue":             "N",
            "transOutIfCalFail":          "T",
            "transOutPmdue":              "N",
            "typeAdmin":                  null,
            "typeCaPopup":                0,
            "typeClsPopup":               0,
            "typeCode":                   "",
            "typeDesc":                   "",
            "typeDisPopup":               0,
            "typeIdnPopup":               0,
            "typeOrder":                  1,
            "typePrePopup":               0,
            "typePurchPopup":             0,
            "typeQeAppr":                 null,
            "typeQeDis":                  null,
            "typeQePre":                  null,
            "typeRev":                    1,
            "typeSpecTitle":              null,
            "typeSrClass":                "P",
            "typeSrRate":                 "F",
            "unitOfMeasureValidate":      "O",
            "unlockWoFromSn":             "F",
            "useCcToTypeRel":             "F",
            "useContractToLocation":      "F",
            "useContractToProgram":       "F",
            "useDefToTypRel":             "F",
            "useDefaultIdent":            "T",
            "useDefectLocRel":            "F",
            "useDisToTypRel":             "F",
            "useFactoryToDef":            "F",
            "useFactoryToOperation":      "F",
            "useFctryStdDsp":             "F",
            "useProcessToDefect":         "F",
            "useProgramToProject":        "F",
            "useProjectToProgram":        "F",
            "useRefdesigCompFromBom":     "F",
            "useSerialFromSn":            "T",
            "useTypeToCaTypeRel":         "F",
            "usingCaTrace":               "F",
            "usingNcTrace":               "T",
            "validateFracasIdentifier":   "O",
            "validateOnSubassyAppliesTo": "B",
            "validateRouting":            "N",
            "verifyLIC":                  null,
            "warnDeletingCheckedOut":     "N",
            "warnIfToolKitCustomer":      "N",
            "warnIfToolKitEmployee":      "N",
            "warnIfToolKitSupplier":      "N",
            "warnIfToolKitTransfer":      "N",
            "wcValidate":                 "O",
            "whoAssignBy":                null,
            "whoModified":                userData.loginId,
            "workSupervisorValidate":     "O",
            "isNew":                      true,
            "dfltNumDysCkO":              10,
            "gtTypeExt":                  {
                'notiTempltWarnUser':   'Default CA Notification Template',
                'notiTempltEscalation': 'Default CA Escalation Template',
                'gtPrgNotifTemplt':     'Default GT Program Notification Template',
            },
            "requireToolClass":           "F"
        };
    }

    setGTType(gtType: ExtendedGtType): void {
        this.gtType = gtType;
        this.gtTypeOriginal = lodash.cloneDeep( gtType );
        this.editedGTType = {};
        this.edited = false;
        this.saveDataDisable = true;
    }

    resetGTType() {
        this.gtType = lodash.cloneDeep(this.gtTypeOriginal);
        this.editedGTType = {};
        this.edited = false;
        this.saveDataDisable = true;
        this.createNewDisable = false;
        this.deleteDisable = false;
    }

    //used to set message on save
    setEditedGTType(param: string, value: any): void {
        this.editedGTType[param] = value;
        this.edited = true;
        this.saveDataDisable = false;
    }

    setRecordEdited() {
        this.saveDataDisable = false;
        this.createNewDisable = true;
        this.deleteDisable = true;
    }

    setGTTypeAndEditedType(param: string, value: any): void {
        this.gtType[param] = value;
        this.setEditedGTType(param, value);
    }

    getOriginalGridData(): ExtendedGtType[] {
        return this.originalGridData;
    }

    getCurrentGtTypeGridResults(): ExtendedGtType[] {
        return this.gtTypeListGridData;
    }

    getCurrentSelectedRecord(): ExtendedGtType {
        return this.gtType;
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentGridResults(gridResults: ExtendedGtType[]): void {
        this.gtTypeListGridData = gridResults;
    }

    setCurrentSelectedRecord(record: ExtendedGtType): void {
        this.gtType = record;
    }

    setCurrentRecordIndex(index: number): void {
        this.currentRecordIndex = index;
    }

    setGridSetting(gridSettings): void {
        this.gridSettings = gridSettings;
    }

    getGridSetting(): any { 
        return this.gridSettings;
    }
}