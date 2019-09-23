// LINT_TAG 71413E2E35B54716A2786A9A68704393754EF14825BAD8EF93F2945BEAAF732
import $log from 'hlog';

const OC = new WeakMap();

class BusinessUnitSetupDomain {
    constructor() {
        OC.set(this, {});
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
        this.editedBuObj = {};
        this.accessType = "";
        this.currentRecordIndex = 0;
        this.newRec = false;
        this.buTypeList = [
            "CHILD",
            "MASTER",
            "STANDALONE",
        ];
    }

    setCurrentRecord(record) {
        this.currentBuRecord = record;
        this.originalRecord = angular.copy(this.currentBuRecord);
        this.editedBuObj = {};
        this.edited = false;
        this.saveDataDisable = true;
        this.newRec = false;
        this.createNewDisable = false;
    }

    createNewRecord (record) {
        //set old record to go back to if cancel instead of create
        this.originalRecord = angular.copy(this.currentBuRecord);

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
            "gusinessAdd3":                '',
            "interfaceType":               null,
            "interfaceDateFmt":            null,
            "mrpVersion":                  0,
            "modSupStatChng":              'F',
            "useEmailForNc":               'T',
            "useEmailForCa":               'T',
            "attachmentInsert":            'T',
            "attachmentLink":              'F',
            "attachmentRemove":            'T',
            "attachmentWeb":               'F',
            "printCsvLblFile":             'F',
            "activateProjAccs":            'F',
            "sigNumOfPrjCh":               null,
            "inclNullProjects":            "T",
            "webHelpRootDir":              null,
            "businessHelpFile":            null,
            "RStatus":                     'A',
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
            "materialTransaction":         "F"
        };
        this.dataModified = true;
        this.newRec = true;
        this.saveDataDisable = false;
        this.createNewDisable = true;
        this.deleteDisable = true;
        this.newGtType = record.gtType;
        this.newGtTypeBusUnit = record.gtTypeBusUnit;
    }

    isDataModified () {
        return this.dataModified;
    }

    dataModified () {
        this.dataModified = true;
    }

    dataSavedOrCleared () {
        this.dataModified = false;
        this.newRec = false;
        this.createNewDisable = false;
    }

    clearDomain() {
        this.initializeDomain();
    }

    resetBuObj() {
        // if(this.originalNcType.typeCode != null){
        this.currentBuRecord = angular.copy(this.originalRecord);
        // }else{
        //     this.setDefaults();
        // }
        this.editedBuObj = {};
        this.edited = false;
        this.saveDataDisable = true;
        this.createNewDisable = false;
        this.newRec = false;
        this.deleteDisable = false;
    }

    dumpToLog() {
        $log.info('businessUnitSetup', OC.get(this));
    }

    static factory() {
        return new BusinessUnitSetupDomain();
    }
}

export default BusinessUnitSetupDomain;
