import { Injectable } from "@angular/core";
import * as lodash from 'lodash';
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GBusinessUnit } from "src/sm_client/app/common/dataservice/domain/gBusinessUnit.model";
import { BusinessUnitDTO } from "src/sm_client/app/common/dataservice/dto/businessUnitDTO.model";
import { GSetupDTO } from "src/sm_client/app/common/dataservice/dto/gSetupDTO.model";
import { TimeZoneInfo } from "src/sm_client/app/common/dataservice/dto/timeZoneInfo.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type businessUnitSetupEvent = "RECORD_SAVED" | "CANCEL_DATA" | "RECORD_CHANGED";
@Injectable({
    providedIn: 'root'
})
export class BusinessUnitSetupDomain extends EventQueueService<businessUnitSetupEvent,any> implements DomainInterface {

   showBuHistory: boolean;
   currentBuMaxRev: number;
   screenIsViewOnly: boolean;
   createNewDisable: boolean;
   deleteDisable: boolean;
   saveDataDisable: boolean;
   edited: boolean;
   businessUnitList: BusinessUnitDTO[];
   currentBuRecord: BusinessUnitDTOExt;
   originalRecord: BusinessUnitDTOExt;
   accessType: string;
   currentRecordIndex : number;
   currentGridPointer : number;
   newRec: boolean;
   buTypeList: string[];
   navigateList: GBusinessUnit[];
   isControlInspectionsAtMbuModified: boolean;
   allAttachmentBarComponents: TipAttachmentBarComponent[];
   allTimeZoneList: TimeZoneInfo[];
   sfeActionItemEmailTemplate: string;
   agentServers: string[];
   toggledAutoClock: boolean;
   toggledAutoPrompt: boolean;
   newGtType: string;
   newGtTypeBusUnit: string;
   originalNcType: BusinessUnitDTOExt;
   currentServerTimeZone: string;
   recordEdited: boolean;
   buHeaderImage: any; 
   hasDeltekInterfaceProfile: number;
   hasOracleInterfaceProfile: number;
   currentSelectedRecordOriginal: GSetupDTO;
   currentSelectedRecord: GSetupDTO;
   isScreenReadOnly: boolean;

    constructor() {
        super();
        this.initializeDomain();
    }
    onBusinessUnitUpdated(userData: any) {
    }
    shouldClear(userData: any): boolean {
       return false;
    }
    clear() {
       this.initializeDomain();
    }

    initializeDomain() {
        this.showBuHistory = false;
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.edited = false;
        this.businessUnitList = [];
        this.currentBuRecord = {};
        this.originalRecord = {};

        this.accessType = "";
        this.currentRecordIndex = 0;
        this.currentGridPointer = 0;
        this.newRec = false;
        this.buTypeList = [
            "CHILD",
            "MASTER",
            "STANDALONE"];
        this.navigateList = [];
        this.isControlInspectionsAtMbuModified = false;
        this.allAttachmentBarComponents = [];
        this.allTimeZoneList = [];
        this.sfeActionItemEmailTemplate = "";
        this.agentServers = [];
    }

    setCurrentRecord(record: BusinessUnitDTOExt) {
        this.currentBuRecord = record;
        this.originalRecord = lodash.cloneDeep(this.currentBuRecord);
        this.edited = false;
        this.saveDataDisable = true;
        this.newRec = false;
        this.createNewDisable = false;
    }

    setCurrentIndex(idx: number) {
        this.currentRecordIndex = idx;
    }

    createNewRecord (record: BusinessUnitDTOExt) {
        //set old record to go back to if cancel instead of create
        this.originalRecord = lodash.cloneDeep(this.currentBuRecord);
        this.currentBuRecord = {
            //GBusinessUnitPk: 0,
            "businessUnit":                record.businessUnit,
            "businessUnitRev":             1,
            "businessUnitDesc":            '',
            "administrator":               'admin',
            "revisedBy":                   record.whoModified,
            "dateRevised":                 record.dateRevised,
            "businessName":                '',
            "businessAdd1":                '',
            "businessAdd2":                '',
            "businessAdd3":                '',
            "interfaceType":               null,
            "interfaceDateFmt":            null,
            "mrpVersion":                  '0',
            "modSupStatChng":              'F',
            "useEmailForNc":               'T',
            "useEmailForCa":               'T',
            "attachmentInsert":            'T',
            "attachmentLink":              'F',
            "attachmentRemove":            'T',
            "attachmentWeb":               'F',
            "printCsvLblFile":             'P',
            "activateProjAccs":            'F',
            "sigNumOfPrjCh":               null,
            "inclNullProjects":            "T",
            "webHelpRootDir":              null,
            "businessHelpFile":            null,
            "rstatus":                     'A', 
            "secInterfaceType":            null,
            "forceFromHost":               'F',
            "useSkillLevelReq":            'F',
            "insertTagStart":              null,
            "insertTagEnd":                null,
            "updateTagStart":              null,
            "updateTagEnd":                null,
            "useEmailForCh":               'T',
            "activateCaAudit":             'T',
            "activateAmAudit":             'T',
            "activateChAudit":             'T',
            "activateNcAudit":             'T',
            "complaintHandlingType":       'STD',
            "autoProcessRiDispOut":        'F',
            "updatePartgrpViaSkiplot":     'F',
            "poFrom":                      'I',
            "activateTmPm":                'F',
            "buIsMasterBu":                record.buType == "MASTER" ? 'T' : 'F',
            "controlInspectionsAtMbu":     'F',
            "allowWoDeactivate":           'T',
            "useEmailForDm":               'T',
            "srCategoryDefault":           null,
            "issuingAgencyCode":           'N',
            "enterpriseIdentifier":        null,
            "attachmentDoc":               'T',
            "activateSupplierBySiteCode":  'F',
            "defaultSiteCode":             'N/A',
            "oraVendorSupplierOnly":       'F',
            "oraPurchaseSupplierOnly":     'F',
            "oraDeleteSupplier":           'F',
            "attachmentScan":              'F',
            "proprietaryAttachments":      'F',
            "autoProcessRiCertClose":      'F',
            "autoProcessRiSkipClose":      'F',
            "autoProcessRiSrcClose":       'F',
            "securityGroupDefault":        null,
            "activateSprAudit":            'T',
            "useEmailForSpr":              'T',
            "autoProcessRiWarehouse":      'F',
            "reasonCdScrap":               null,
            "reasonCdReject":              null,
            "reasonCdDestroy":             null,
            "activateOutboundPoRouting":   'F',
            "activateClassKLevelQa":       'F',
            "dfltItemMasterDefectLimit":   0,
            "attachmentObtainTemplate":    'T',
            "allowAttachLinkTemplate":     'T',
            "reportHeaderImage":           null,
            "reportImageFilename":         null,
            "printReportImage":            'F',
            "generateUidSnAssign":         'F',
            "uidDelimiter":                null,
            "ipTypeCodeDefault":           null,
            "prvntWoCloseOpenIp":          'T',
            "prvntWoCloseOpenNc":          'T',
            "prvntWoCloseMissingConfig":   'T',
            "prvntWoCloseIncompConfig":    'T',
            "prvntWoCloseDeviceConfig":    'F',
            "prvntWoCloseRoutedQty":       'F',
            "activateExcessiveRework":     'F',
            "activateExcessiveDelidding":  'F',
            "dfltItemMasterReworkLimit":   0,
            "dfltItemMasterDelidLimit":    0,
            "allowAdhocMeasurements":      'T',
            "includeChildSuppliers":       'F',
            "autoProcessRiCertNotPnF":     'F',
            "loadBuyerCodeFromReceiver":   'T',
            "allowEditRouteFromHost":      'F',
            "allowSearchComments":         'F',
            "allowSearchAttachments":      'F',
            "activateOutSnAssignments":    'F',
            "usePrvntWoDfltInInt":         'T',
            "parentBu":                    record.parentBu,
            "allowReleasedFlag":           'F',
            "activateOutboundTestInsp":    'F',
            "startingAssetNumber":         1,
            "endingAssetNumber":           999999999,
            "activateSkillLevelWoClose":   'F',
            "skillLevelWoClose":           null,
            "genUidOnlyUidTraceParts":     'F',
            "allowMslLevel":               'T',
            "autoLoadWorkOrderRoutings":   'F',
            "activateOutboundNc":          'F',
            "adminEmailLoginid":           null,
            "autoProcessSkipTraceable":    'F',
            "useOrgForCriteria":           'F',
            "autoProcessCheckItemTrace":   'F',
            "clearDatesOnChkinoutModify":  'F',
            "chkoutLoginPrmpt":            'F',
            "forceDefectCodeBySecgroup":   'F',
            "showSfeClocks":               'T',
            "autoProcessSupplierApproved": 'F',
            "activateArchiveData":         'F',
            "useCode39Extended":           'F',
            "uidOutputDirectory":          '\\',
            "contractTypeValidate":        'O',
            "serialLotAssignmentAt":       'Receipt',
            "activateOutboundIpInspect":   'F',
            "activateOutboundMfg":         'F',
            "autoCreateConfiguration":     'F',
            "activateTimeCharging":        'F',
            "costpointDisposition":        'C',
            "activateSnSpecialChars":      'F',
            "specialCharacters":           null,
            "includeHomescreenImage":      'F',
            "homescreenCommentsMtsn":      0,
            "attachGrpComments":           0,
            "activateOutboundWoComp":      'F',
            "ipTransType":                 'C',
            "ncTransType":                 null,
            "oraMaterialLotTransaction":   'F',
            "receiverAsLotCode":           'F',
            "referentialTraceability":     'F',
            "ipCreateOutboundOnInsert":    'F',
            "ipCreateOutboundOnComplete":  'F',
            "ipCreateOutboundOnUpdate":    'F',
            "usePickListCreateConfig":     'F',
            "allowMassUpdateItemMaster":   'F',
            "enableWarehouseItemRel":      "F",
            "workOrderAsLotCode":          'F',
            "useCauseCodePaymentDisp":     'F',
            "approvalGroup":               "",
            "costpointDitPaymentDisp":     'C',
            "activatePurgeData":           'F',
            "oraRiSerialTrans":            'F',
            "sendOnlyCompletedReceiver":   'F',
            "autoCreateLotConfiguration":  'F',
            "hostOrganizationAslEnabled":  "F",
            "hostOrganizationAslList":     "F",
            "materialTransaction":         "F",
            "escLevelLimit":               0,
            "escLimitExcContact":          null,
            "mrpDispositionCode":          'Accept',
            "purgeDbRecordsOlderThan":     0,
            "timeZoneInfo":                record.timeZoneInfo,
            "createOutboundHostRoutingRecords": "F",
            "gBusinessUnitExt":            {
                "sendLaborChargingDataExt":   'F',
                "hostMatConsumption":         'T',
                "sfeActionItemEmailTemplate": this.sfeActionItemEmailTemplate,
                "activateAcByProgCode":       "F",
                "enableExternalLink":         "T",
                "agentServer":                null,
                "prvntNonHostStepLaborChrg":  "F",
                "enableEmailAgent":           "F",
                "suppHostOrderForWip":        "F",
                "suppHostOrderForCompleted":  "F"
            }
        };
        this.recordEdited = true;
        this.newRec = true;
        this.saveDataDisable = false;
        this.createNewDisable = true;
        this.deleteDisable = true;
        this.newGtType = record.gtType;
        this.newGtTypeBusUnit = record.gtTypeBusUnit;
        this.dispatchEvent('RECORD_CHANGED');
    }

    isDataModified () {
        return this.recordEdited;
    }

    dataModified () {
        this.recordEdited = true;
    }

    dataSavedOrCleared () {
        this.recordEdited = false;
        this.newRec = false;
        this.createNewDisable = false;
    }

    clearDomain() {
        this.initializeDomain();
    }

    resetBuObj() {
       
        this.currentBuRecord = lodash.cloneDeep(this.originalRecord);
        this.edited = false;
        this.saveDataDisable = true;
        this.createNewDisable = false;
        this.newRec = false;
        this.deleteDisable = false;
    }

    isARootBU(data) {
        let rootBuList = this.navigateList.filter(bu => bu.businessUnit === data.businessUnit);
        return rootBuList.length > 0;
    }

    updateNavigateListRecord(data: BusinessUnitDTOExt) {
        for (let i = 0; i < this.navigateList.length; i++) {
            if (this.navigateList[i].businessUnit === data.businessUnit) {
                this.navigateList[i] = data;
                this.currentGridPointer = i;
                return;
            }
        }
    }

    createNavigateList(businessUnitList: BusinessUnitDTO[]) {
        let rootNodeList = businessUnitList.filter(bu => !bu.parentId);
        rootNodeList.forEach(root => {
            this.navigateList = this.navigateList.concat(this.getAllChildRecord(root));
        });
    }

    getParentRecord(data: BusinessUnitDTOExt) {
        let rootBuList = this.navigateList.filter(bu => bu.businessUnit === data.parentBu);
        return rootBuList.length > 0 ? rootBuList[0] : null;
    }

    existsInList(data: BusinessUnitDTO, dataList: BusinessUnitDTO[]) {
        let listItem = dataList.filter(bu => bu.businessUnit === data.parentId);
        return listItem.length > 0;
    }

    getAllChildRecord(data: BusinessUnitDTO) {
        let childList = [];
        let notProcessedYet = [];
        let nextChild = data;
        notProcessedYet.push(nextChild);
        while (notProcessedYet.length > 0) {
            let currentParent = notProcessedYet.splice(0, 1)[0];
            let next = this.businessUnitList.filter(bu => bu.parentId === currentParent.businessUnit);
            if (next.length > 0) {
                next.forEach(child => {
                    if (!this.existsInList(child, childList)) {
                        notProcessedYet.push(child);
                    }
                });
            }
            childList.push(currentParent);
        }
        return childList;
    }
}

export interface BusinessUnitDTOExt extends BusinessUnitDTO {
    isCommentRevised?: string;
    commentText?: string;
    timeZoneInfo?: TimeZoneInfo;
    buType?: string;
    whoModified?: string;
    gtType?: string;
    gtTypeBusUnit?: string;
}