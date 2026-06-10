import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import { RelationTabDomainInterface } from "src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface";
import * as lodash from 'lodash';
import { SnSetupDTO } from "src/sm_client/app/common/dataservice/dto/snSetupDTO.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type SnParamsDomainEventTypes = 
    'UI_CONFIG_LANGUAGE_CHANGED' |
    'RECORD_EDITABLE' |
    'RECORD_CHANGED_OR_SAVED_OR_CANCELED';

export interface ExtendedSnSetupDTO extends SnSetupDTO {
    isActive?: string;
}

@Injectable({
    providedIn: 'root',
  })
export class SnParamsDomain extends EventQueueService<SnParamsDomainEventTypes, any> implements DomainInterface, RelationTabDomainInterface {
    businessUnit: string;
    userData: any;
    screenIsViewOnly: boolean;
    relationDataEdited: boolean;
    saveDataDisable: boolean;
    localizationService: LocalizationService;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    dataChanged: boolean;
    recordNotEditing: boolean;
    selectedListRow: ExtendedSnSetupDTO = {};
    currentSnParamsRecordIndex: number;
    originalRecord: ExtendedSnSetupDTO;
    snParamsGridData: ExtendedSnSetupDTO[];
    isFromUIConfig: boolean;
    currentGridResults: ExtendedSnSetupDTO[];
    createNewDisable: boolean;
    accessType: string;
    deleteDisable: boolean;
    latestSnSetupSn?: number;
    attachmentSettings: TipAttachmentSettings;

    constructor() {
        super();
        this.clear();
    }
    
    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (userData && this.selectedListRow?.businessUnit !== userData.businessUnit)
    }

    clear(): void {
        this.screenIsViewOnly = false;
        this.saveDataDisable = true;
        this.saveDataDisable = true;
        this.allAttachmentBarComponents = [];
    }

    setScreenAccess() {
        let isEditable = true;
        if (!this.selectedListRow || this.accessType != 'E' || this.recordNotEditing) {
            isEditable = false;
        }
        return isEditable;
    }

    setTraceableConfigurationScreenAccess() {
        return this.accessType == 'E';
    }

    getSnParamsGridData(): ExtendedSnSetupDTO[] {
        return this.snParamsGridData;
    }
    setSnParamsGridData(data: ExtendedSnSetupDTO[]): void {
        this.snParamsGridData = data;
    }
    getCurrentGridResults(): ExtendedSnSetupDTO[] {
        return this.currentGridResults;
    }
    setCurrentGridResults(data: ExtendedSnSetupDTO[]): void {
        this.currentGridResults = data;
    }
    getSelectedListRow(): ExtendedSnSetupDTO {
        return this.selectedListRow;
    }
    setSelectedListRow(data: ExtendedSnSetupDTO): void {
        this.selectedListRow = lodash.cloneDeep(data);
    }
    getCurrentSnParamsRecordIndex(): number {
        return this.currentSnParamsRecordIndex;
    }
    setCurrentSnParamsRecordIndex(index: number): void {
        this.currentSnParamsRecordIndex = index;
    }
    
    getDefaults(): any {
        return {
            "snsetupSn":                    0,
            "snValidate":                   "V",
            "pnValidate":                   "O",
            "woValidate":                   "O",
            "defectValidate":               "O",
            "cnfgUSnValidate":              "V",
            "cnfgLSnValidate":              "V",
            "componentValidate":            "O",
            "supplierValidate":             "O",
            "custSnValidate":               "V",
            "snPrefix":                     null,
            "snUniqueOrSnPn":               "P",
            "csnUniqOrSnPn":                "P",
            "dfltWaveOpCode":               "WAVE",
            "dfltLabelOpCode":              "ASSIGN",
            "dfltStockOpCode":              "STOCK",
            "dfltScrapOpCode":              "SCRAP",
            "dfltReAsgnOpcde":              "REASSIGN",
            "skipDefectNoPF":               "T",
            "usingNcTrace":                 "T",
            "updtNxtRtedOpcd":              "T",
            "updtQueTimeHrs":               "T",
            "updtWoStatus":                 "T",
            "reqCnfmDfctInfo":              "T",
            "snGtrThanWoQty":               "P",
            "firstShiftStart":              null,
            "firstShiftEnd":                null,
            "secondShiftStart":             null,
            "secondShiftEnd":               null,
            "thirdShiftStart":              null,
            "thirdShiftEnd":                null,
            "snEnterOrSnAss":               null,
            "employeeValidate":             "O",
            "licensedUsers":                null,
            "operationValidate":            "O",
            "allowDupLl":                   "F",
            "setRetstReinspct":             "T",
            "alwRetstReinspct":             "T",
            "dfltEssOpCode":                "ESS",
            "checkPartRev":                 "F",
            "dfltUnAsgnOpcde":              "UNASSIGN",
            "useSnFromRi":                  "T",
            "lockPartRev":                  "F",
            "revFromBomRecv":               "R",
            "lockUlConfgCmnt":              "F",
            "substPartRev":                 "N/A",
            "usingSpecInstructions":        "T",
            "invokeTraceControl":           "P",
            "invokeTraceControlDevice":     "T",
            "clearAllTiFields":             "F",
            "attachmentGrp":                0,
            "receiverValidate":             "O",
            "dateCodeValidate":             "O",
            "lotCodeValidate":              "O",
            "substPartNumber":              "N/A",
            "useOperationToDefectRel":      "F",
            "workCenterValidate":           "O",
            "allowDateCodeEntry":           "T",
            "disableCompDetails":           "F",
            "suppressNonTraceItems":        "T",
            "incrementBomRevisionTrace":    "F",
            "updateBomFromItemMaster":      "T",
            "validateConfigAfterChange":    "F",
            "allowCommentWithZeroDefect":   "T",
            "promptTestInspPrint":          "F",
            "heatCodeValidate":             "O",
            "traceCodeValidate":            "O",
            "activateTraceItemConfig":      "F",
            "allowMultipleTiEntry":         "F",
            "enableConfigUpdate":           "T",
            "useEffDateToCreateConfig":     "F",
            "woConfigEffDate":              null,
            "useRefdesigCompFromBom":       "F",
            "lowerWorkOrderValidate":       "O",
            "defaultAllowRevDiffValue":     "F",
            "substWorkOrder":               "N/A",
            "moveOpcodeAfterPart":          "T",
            "updateOpcodeInConfigChain":    "T",
            "filterOpcodeFindForm":         "F",
            "updateConfigFromBom":          "D",
            "autoCreateConfiguration":      "T",
            "allowPhantomSnAssign":         "F",
            "defaultOpcodeConfig":          "ASBLT",
            "activateRevDiffCheck":         "T",
            "ignoreTraceByUid":             "T",
            "validateLowerLevelComplete":   "P",
            "enableLowerQaConfirm":         "F",
            "useAllRevsWhenUsingBom":       "T",
            "useDevHistRecsOnly":           "T",
            "gageValidate":                 "O",
            "toolNumbersEntered":           "M",
            "requireGotoUsesSnpn":          "F",
            "removeFailChainChildRecs":     "F",
            "lockOpcodeOnFailChain":        "F",
            "warnIfRetestInsp":             "T",
            "lowerRevFromBomRecv":          "T",
            "forceCompDetailsByDefect":     "F",
            "componentSnValidate":          "O",
            "componentHeatValidate":        "O",
            "componentDateValidate":        "O",
            "componentLotValidate":         "O",
            "componentTraceValidate":       "O",
            "componentRefDesigValidate":    "O",
            "validatePhantomNextAssembly":  "O",
            "deviceApprSkillLevel":         null,
            "showAllNcViewConfig":          "T",
            "allowDevApprOpenNc":           "M",
            "allowSuppressExtParts":        "T",
            "showItemMasterPartRev":        "F",
            "showInspectionPartRev":        "T",
            "showWoInfoOnInspection":       "F",
            "useAltOpDeviceApproval":       "F",
            "contractValidate":             "O",
            "lockContractFld":              "F",
            "projectValidate":              "O",
            "lockProjectFld":               "F",
            "requireStepOrder":             "F",
            "requireStepOrderSub":          "F",
            "turnOffPartRevSpecInst":       "F",
            "substPartRevSpecInst":         "N/A",
            "alwDvaprSerialAccept":         "F",
            "showAllNonUniqTraceByRi":      "F",
            "pvtDvaprSerialNoAcptRidis":    "F",
            "showAllNonUniqTraceByIp":      "F",
            "pvtDvaprSerialNoAcptIpdis":    "F",
            "showSerialSntestInspFail":     "F",
            "evlNonroutSpcFailAsExcept":    "F",
            "prvntDevApprIncompWoRoute":    null,
            "evalLlLotCodeAsWo":            null,
            "isActive":                     "T",
            "commentsMtsn":                 0,
            "commentsText":                 null,
            "isCommentRevised":             null,
            "rnmbrValidate":                "M",
            "shelfLifeWipExpireValidate":   "O",
            "shelfLifeExpireValidate":      "O",
            "inventoryItemNumberValidate":  "O",
            "enableLowerTraceConfEmail":    "F",
            "notifyTemplate":               null,
            "businessUnit":                 this.userData.businessUnit,
            "includeWoTravelerInGenealogy": "F",
            "evalWoCompFailAsExcept":       "F"
        };
    }
}