import { Injectable, signal } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { RskTypeHist } from 'src/sm_client/app/common/dataservice/domain/rskTypeHist.model';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "../../../../../interfaces/domain.interface";
import { RelationTabDomainInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface';

export type RskTypeDomainEventTypes = "RSK_TYPE_RECORD_CHANGED" | "RSK_SHOW_HISTORY_CHANGED" | "RSK_TYPE_RECORD_DELETED" | "UI_CONFIG_LANGUAGE_CHANGED";

@Injectable({
    providedIn: 'root',
})
export class RskTypeDomain extends EventQueueService<RskTypeDomainEventTypes, any> implements DomainInterface, RelationTabDomainInterface {
    readonly rskTypeGridData = signal<RskTypeHist[]>([]);
    readonly rskTypeGridResults = signal<RskTypeHist[]>([]);
    readonly currentSelectedRecord = signal<RskTypeHist>({});
    readonly currentRecordIndex = signal(-1);
    readonly showHistory = signal(false);
    readonly newRecord = signal(false);
    readonly recordEdited = signal(false);
    readonly saveDataDisable = signal(true);
    readonly isScreenReadOnly = signal(false);
    readonly relationDataEdited = signal(false);
    readonly comments = signal("");

   
    gridSettings: any;
    savedRskTypeGridData: RskTypeHist[];
    savedRskTypeGridResults: RskTypeHist[];
    savedCurrentRecordIndex: number;
    savedCurrentSelectedRecord: RskTypeHist;
    savedGridSettings: {};
    currentSelectedRecordOriginalData: RskTypeHist;
    savedIsScreenReadOnly: boolean;
    isCommentsUpdated: boolean;
    businessUnit: string;
    rskTypeGridDataSource: TipGridDataSource<RskTypeHist>;
    localizationService: LocalizationService;
    allAttachmentBars: TipAttachmentBarComponent[];
    attachmentSettings: TipAttachmentSettings;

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
        this.clearFlags();
        this.setRskTypeGridData([]);
        this.setRskTypeGridResults([]);
        this.setCurrentRecordIndex(-1);
        this.setCurrentSelectedRecord({});
        this.setGridSetting({});
        this.setSavedRskTypeGridData([]);
        this.setSavedRskTypeGridResults([]);
        this.setSavedCurrentRecordIndex(-1);
        this.setSavedCurrentSelectedRecord({});
        this.setSavedGridSettings({});
        this.setCurrentSelectedRecordOriginalData({});
        this.setShowHistory(false);
        this.setIsScreenReadOnly(false);
        this.setSavedIsScreenReadOnly(false);
        this.setAllAttachmentBars([]);
    }

    clearFlags(): void {
        this.setNewRecord(false);
        this.setRecordEdited(false);
        this.setSaveDataDisable(true);
        this.setRelationDataEdited(false);
        this.setIsCommentsUpdated(false);
        this.setComments("");
    }

    getRskTypeGridData(): RskTypeHist[] {
        return this.rskTypeGridData();
    }

    setRskTypeGridData(rskTypeGridData: RskTypeHist[]): void {
        this.rskTypeGridData.set(rskTypeGridData);
    }

    getRskTypeGridResults(): RskTypeHist[] {
        return this.rskTypeGridResults();
    }

    setRskTypeGridResults(rskTypeGridResults: RskTypeHist[]): void {
        this.rskTypeGridResults.set(rskTypeGridResults);
    }

    getCurrentSelectedRecord(): RskTypeHist {
        return this.currentSelectedRecord();
    }

    setCurrentSelectedRecord(currentSelectedRecord: RskTypeHist): void {
        this.currentSelectedRecord.set(currentSelectedRecord || {});
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex();
    }

    setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex.set(currentRecordIndex);
    }

    getGridSetting(): any {
        return this.gridSettings;
    }

    setGridSetting(gridSetting: any): void {
        this.gridSettings = gridSetting;
    }

    isRecordEdited(): boolean {
        return this.recordEdited();
    }

    setRecordEdited(recordEdited: boolean): void {
        this.recordEdited.set(recordEdited);
    }

    isNewRecord(): boolean {
        return this.newRecord();
    }

    setNewRecord(newRecord: boolean): void {
        this.newRecord.set(newRecord);
    }

    getSavedRskTypeGridData(): RskTypeHist[] {
        return this.savedRskTypeGridData;
    }

    setSavedRskTypeGridData(savedRskTypeGridData: RskTypeHist[]): void {
        this.savedRskTypeGridData = savedRskTypeGridData;
    }

    getSavedRskTypeGridResults(): RskTypeHist[] {
        return this.savedRskTypeGridResults;
    }

    setSavedRskTypeGridResults(savedRskTypeGridResults: RskTypeHist[]): void {
        this.savedRskTypeGridResults = savedRskTypeGridResults;
    }

    getSavedCurrentRecordIndex(): number {
        return this.savedCurrentRecordIndex;
    }

    setSavedCurrentRecordIndex(savedCurrentRecordIndex: number): void {
        this.savedCurrentRecordIndex = savedCurrentRecordIndex;
    }

    getSavedCurrentSelectedRecord(): RskTypeHist {
        return this.savedCurrentSelectedRecord;
    }

    setSavedCurrentSelectedRecord(savedCurrentSelectedRecord: RskTypeHist): void {
        this.savedCurrentSelectedRecord = savedCurrentSelectedRecord;
    }

    getSavedGridSettings(): any {
        return this.savedGridSettings;
    }

    setSavedGridSettings(savedGridSettings: any): void {
        this.savedGridSettings = savedGridSettings;
    }

    getCurrentSelectedRecordOriginalData(): RskTypeHist {
        return this.currentSelectedRecordOriginalData;
    }

    setCurrentSelectedRecordOriginalData(currentSelectedRecordOriginalData: RskTypeHist): void {
        this.currentSelectedRecordOriginalData = currentSelectedRecordOriginalData;
    }

    updateCurrentSelectedRecordField(field: keyof RskTypeHist, value: any): void {
        this.currentSelectedRecord.update(record => ({...record, [field]: value}));
    }

    getShowHistory(): boolean {
        return this.showHistory();
    }

    setShowHistory(showHistory: boolean): void {
        this.showHistory.set(showHistory);
    }

    getIsScreenReadOnly(): boolean {
        return this.isScreenReadOnly();
    }

    setIsScreenReadOnly(isScreenReadOnly: boolean): void {
        this.isScreenReadOnly.set(isScreenReadOnly);
    }

    getSavedIsScreenReadOnly(): boolean {
        return this.savedIsScreenReadOnly;
    }

    setSavedIsScreenReadOnly(savedIsScreenReadOnly: boolean): void {
        this.savedIsScreenReadOnly = savedIsScreenReadOnly;
    }

    setRelationDataEdited(relationDataEdited: boolean): void {
        this.relationDataEdited.set(relationDataEdited);
    }

    getIsCommentsUpdated(): boolean {
        return this.isCommentsUpdated;
    }

    setIsCommentsUpdated(isCommentsUpdated: boolean): void {
        this.isCommentsUpdated = isCommentsUpdated;
    }

    getComments(): string {
        return this.comments();
    }

    setComments(comments: string): void {
        this.comments.set(comments);
    }

    getAllAttachmentBars(): TipAttachmentBarComponent[] {
        return this.allAttachmentBars;
    }

    setAllAttachmentBars(allAttachmentBars: TipAttachmentBarComponent[]): void {
        this.allAttachmentBars = allAttachmentBars;
    }

    getSaveDataDisable(): boolean {
        return this.saveDataDisable();
    }

    setSaveDataDisable(saveDataDisable: boolean): void {
        this.saveDataDisable.set(saveDataDisable);
    }

    getNewRecord(userData: any): RskTypeHist {
        return {
            "type":                        "",
            "typeRev":                     0,
            "typeDesc":                    null,
            "typeOrder":                   null,
            "autoAssignAuthorWa":          "F",
            "autoAssignAuthorWcl":         "F",
            "approveAssignmnt":            null,
            "waitClsAssignmnt":            null,
            "alwVdFromNew":                "T",
            "alwVdFromWp":                 "T",
            "alwVdFromWa":                 "T",
            "alwVdFromWcl":                "T",
            "alwVdFromCls":                "T",
            "alwVdFromWfl":                "T",
            "restrictTaskCompletion":      "T",
            "editTaskPlanDateComplete":    "F",
            "activateParallelEmails":      "F",
            "restrictCls":                 "F",
            "alwRvrsFromCls":              "F",
            "rvrsCmntPrmpt":               "F",
            "forceReverseComment":         "F",
            "reasCmntPrmpt":               "F",
            "forceReassignComment":        "F",
            "resetEscIfReassign":          "T",
            "limitReassignToAuthor":       "F",
            "sendTaskEmailApproved":       "T",
            "notifiTempltReassigned":      'Default RSK Reassignment Template',
            "notifiTempltWarnUser":        'Default RSK Warn User Template',
            "notifiTempltEscalation":      'Default RSK Escalation Template',
            "notifiTempltTaskCompleted":   'Default RSK Task Plan Template',
            "escNotifyNew":                null,
            "escOverdueNew":               null,
            "escNotifyWp":                 null,
            "escOverdueWp":                null,
            "escNotifyWa":                 null,
            "escOverdueWa":                null,
            "escNotifyWcl":                null,
            "escOverdueWcl":               null,
            "reqTaskActionDueDate":        'F',
            "sendTaskEmailAssigned":       'T',
            "sendTaskEmailPrior":          'T',
            "commentsMtsn":                0,
            "attachmentGrp":               0,
            "forceRskSummary":             "F",
            "lockSupplierFld":             "F",
            "lockPnFld":                   "F",
            "lockContractFld":             "F",
            "lockProjectFld":              "F",
            "lockPoFld":                   "F",
            "lockPlannerFld":              "F",
            "lockProgramFld":              "F",
            "lockCustomerNumber":          "F",
            "lockCustomerName":            "F",
            "lockPoLineFld":               "F",
            "lockSiteCode":                "F",
            "lockBuyerFld":                "F",
            "poNumberValidate":            'O',
            "snValidate":                  'O',
            "pnValidate":                  'O',
            "contractValidate":            'O',
            "projectValidate":             'O',
            "customerNumberValidate":      'O',
            "customerNameValidate":        'O',
            "programValidate":             'O',
            "ownerValidate":               'O',
            "businessUnit":                userData.businessUnit,
            "useEmailForRsk":              'T',
            "useRskToStdText":             "F",
            "nextRunDate":                 null,
            "allowRskInSrRpt":             "F",
            "calcRespWWrkday":             "F",
            "appliesToSr":                 "F",
            "lockPriorityFld":             "F",
            "useRskToCc":                  "F",
            "useRskToCa":                  "F",
            "editOwnerWoReverse":          "F",
            "frcDsplyRskPop":              "F",
            "frcCmpltRskPop":              "F",
            "rskShowRskDesc":              "F",
            "rskShowCcDesc":               "F",
            "frcDsplyDisPop":              "F",
            "frcCmpltDisPop":              "F",
            "frcDsplyFlwPop":              "F",
            "typeIdnPopup":                0,
            "frcDsplyIdnPop":              "F",
            "frcCmpltIdnPop":              "F",
            "printRskPopup":               "F",
            "printDisPopup":               "F",
            "printFlwPopup":               "F",
            "printIdnPopup":               "F",
            "alwIdentEdit":                "F",
            "lockRskLotQty":               "F",
            "lockRskQtyInsp":              "F",
            "lockRskQtyNc":                "F",
            "useRskToCategory":            "F",
            "autoAssignAuthorWfl":         "F",
            "factryCdValidate":            "F",
            "locationValidate":            "F",
            "fillCcWca":                   "F",
            "fillRskWca":                  "F",
            "activateTaskPlanningDis":     "F",
            "mustCompleteAssignTo":        "F",
            "fillCatNew":                  "F",
            "mustEnterRskDesc":            "F",
            "wcaAssignmntCc":              "F",
            "rskTypeClass":                "F",
            "appliesToPs":                 "F",
            "fillPcNew":                   "F",
            "forceProcessDis":             null,
            "mustEnterPaDesc":             "F",
            "wcValidate":                  "F",
            "lockWorkCntrFld":             "F",
            "lockCategoryFld":             "F",
            "lockProcessFld":              "F",
            "validateFracasIdentifier":    "F",
            "useDateResponseReceived":     "F",
            "mustEnterDiscrepancyDesc":    "F",
            "typeStyle":                   "F",
            "emergencyResponse":           "F",
            "containment":                 "F",
            "effectiveness":               "F",
            "allowPopupPrinting":          "F",
            "mustEnterCauseDesc":          "F",
            "mustEnterContainmentText":    "F",
            "allowPortalViewWoCause":      "F",
            "frcCmpltFlwPop":              "F",
            "priorityRatingValidate":      "F",
            "forceRskDateIdentified":      "F",
            "requireRsknumber":            "F",
            "useRskToProcess":             "F",
            "useRskTypeToFactory":         "F",
            "activateFirstPass":           "F",
            "lockWorkSupervisorFld":       "F",
            "workSupervisorValidate":      "F",
            "ignorePredecessor":           "F",
            "lockDateCreated":             "F",
            "reqFollowupComment":          "F",
            "reqFollowupCommentTask":      "F",
            "promptDateExtendedComment":   "F",
            "requireDateExtendedComment":  "F",
            "useRskToDefectLocation":      "F",
            "forceLotQty":                 "F",
            "forceInspectQty":             "F",
            "forceNcQty":                  "F",
            "categoryValidate":            "F",
            "processValidate":             "F",
            "forceCostOfQuality":          "F",
            "mslLevelValidate":            "F",
            "plannerValidate":             "F",
            "productGroupValidate":        "F",
            "productSubGroupValidate":     "F",
            "manPartNumValidate":          "F",
            "siteCodeValidate":            "F",
            "buyerValidate":               "F",
            "supplierPartValidate":        "F",
            "woValidate":                  "F",
            "drawingNumValidate":          "F",
            "drawingRevValidate":          "F",
            "enditemSnValidate":           "F",
            "custRskNumberValidate":       "F",
            "lotNumValidate":              "F",
            "partCriticalityValidate":     "F",
            "costValidate":                "F",
            "quantityValidate":            "F",
            "salesOrdNumValidate":         "F",
            "salesOrdLineNumValidate":     "F",
            "forceDateActionDue":          "F",
            "defLocValidate":              "F",
            "lockDefLocFld":               "F",
            "activateHumanFactor":         "F",
            "validateHumanFactorCategory": "F",
            "lockHumanFactorCategory":     "F",
            "editSupplierWoReverse":       "F",
            "lockLocationFld":             "F",
            "editSummaryWoReverse":        "F",
            "editPartWoReverse":           "F",
            "editAssocDocsWoReverse":      "F",
            "editWorkOrderWoReverse":      "F",
            "editFactoryWoReverse":        "F",
            "editWorkCenterWoReverse":     "F",
            "editFracasWoReverse":         "F",
            "editDateRespRecWoReverse":    "F",
            "editDateRespDueWoReverse":    "F",
            "editDateExtendedWoReverse":   "F",
            "editRskPriorityWoReverse":    "F",
            "editAssocPartsWoReverse":     "F",
            "editCustDueDateWoReverse":    "F",
            "editDateSubCustWoReverse":    "F",
            "editProjContWoReverse":       "F",
            "editPopupWoReverseId":        "F",
            "editCatOnDiscrepTab":         "F",
            "editProcessOnDiscrepTab":     "F",
            "editDefLocOnDiscrepTab":      "F",
            "editDiscDescOnDiscrepTab":    "F",
            "editPopupWoReverseDisc":      "F",
            "editCauseOnCauseTab":         "F",
            "editCauseDescOnCauseTab":     "F",
            "editRskOnCauseTab":           "F",
            "editPrevDescOnCauseTab":      "F",
            "editRskDescOnCauseTab":       "F",
            "editPopupWoReverseWca":       "F",
            "editFlwCommOnFlwTab":         "F",
            "editDateActDueOnFlwTab":      "F",
            "editDateEffOnFlwTab":         "F",
            "editQtyEffOnFlwTab":          "F",
            "editUnitEffOnFlwTab":         "F",
            "editPopupWoReverseFlw":       "F",
            "custDueDateValidate":         "F",
            "dateSubmitToCustValidate":    "F",
            "consolidateTaskPlan":         "F",
            "disableTaskPlan":             "F",
            "allowTypeEditTaskPlanReq":    "F",
            "useProjectToProgram":         "F",
            "useRiskAssessment":           "F",
            "editLocationCodeWoReverse":   "F",
            "enableApprovalRelation":      "F",
            "mustEnterEffectivenessText":  "F",
            "calcWflDueWithDefFlwDays":    "F",
            "subtierSupplierValidate":     "F",
            "statusForTaskEmail":          "F",
            "riskPriorityMedThres":        null,
            "riskPriorityHighThres":       null,
            "riskPriorityExtrThres":       null,
            "riskPriorityLowColor":        '#00ff00',
            "riskPriorityMedColor":        '#ffff00',
            "riskPriorityHighColor":       '#ff7f7f',
            "riskPriorityExtrColor":       '#ff0000',
            "riskPriorityLowCaReq":        'F',
            "riskPriorityMedCaReq":        'F',
            "riskPriorityHighCaReq":       'T',
            "riskPriorityExtrCaReq":       'T',
            "riskPriorityLowReEvalReq":    'F',
            "riskPriorityMedReEvalReq":    'F',
            "riskPriorityHighReEvalReq":   'F',
            "riskPriorityExtrReEvalReq":   'F',
            "riskEvalAcceptable":          null,
            "riskEvalTolerable":           null,
            "riskEvalUndesirable":         null,
            "riskEvalIntolerable":         null,
            "riskEvalRare":                null,
            "riskEvalImprobable":          null,
            "riskEvalPossible":            null,
            "riskEvalProbable":            null,
            "riskPrioritySpecRatio":       0,
            "reqAllLinkedCaCls":           "F",
            "alwTaskPlanCompleteWoCa":     'N',
            "reqClsCaForTaskPlanComp":     'N',
            "transferTextForCa":           "T",
            "useRskTypeToCaTypeRel":       "F",
            "limitTaskPlanComplete":       'N',
            "usingCaTrace":                "F",
            "requireCommentOnDateExtended":"F",
        };
    }
}
