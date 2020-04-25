// LINT_TAG 6A8ECAA9B83A8EA5BD55A83826CF3C8DC274ADCE1DE8891B573940E43B7C723D
'use strict';
import $log from 'hlog';

class ItemMasterUiConfigDomain {
    constructor() {
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.uiConfig = {};
        this.originalUiConfig = {};
        this.editedUiConfig = {};
        this.uiConfigHist = {};
        this.uiConfigNameList = [];
        this.uiConfigEdited = false;
        // this.dispositionCodeList = [];
        // this.processReportList = [];
        // this.causeCodeList = [];
        // this.defectCodeList = [];
        // this.disCodeList = [];
        // this.originalGridData = [];
        // this.uiConfigListGridData = [];
    }

    /**Call on new NC Type creation */
    setDefaults(userData) {
        this.uiConfig = this.defaultUiConfig();
        this.originalUiConfig = {};
        this.uiConfigEdited = false;
    }

    defaultUiConfig() {
        return {
            "acItemMasterUiConfigPk":                           0,
            "uiConfigRev":                                      0,
            "validateQueryPartNumber":                          "O",
            "validateQueryPartRevision":                        "O",
            "validateQueryPartIsOnHold":                        "O",
            "validateQueryPartBuyer":                           "O",
            "validateQueryPartPlanner":                         "O",
            "validateQueryPartDesc":                            "O",
            "validateQueryProdGroup":                           "O",
            "validateQueryProductSubgroup":                     "O",
            "validateQueryDrawingNumber":                       "O",
            "validateQueryMslLevel":                            "O",
            "validateQueryPartCriticalityCode":                 "O",
            "validateQueryCommRefNum":                          "O",
            "validateQueryModelNumber":                         "O",
            "validateQueryClassCode":                           "O",
            "validateQueryInvCode":                             "O",
            "validateQueryPartGroup":                           "O",
            "validateQueryFactoryCode":                         "O",
            "validateQueryRouteCodeSn":                         "O",
            "validateQueryRouteNumber":                         "O",
            "validateQueryNationalStockNumber":                 "O",
            "validateQueryTimeControlledItem":                  "O",
            "validateQueryLifeCycleDuration":                   "O",
            "validateQueryShelfLife":                           "O",
            "validateQuerySuppressMatAllocToHost":              "O",
            "validateQueryTraceBySerialNumber":                 "O",
            "validateQueryTraceByHeatCode":                     "O",
            "validateQueryTraceByLotCode":                      "O",
            "validateQueryTraceByTraceCode":                    "O",
            "validateQueryTraceByDateCode":                     "O",
            "validateQueryTraceByWorkOrder":                    "O",
            "validateQueryTraceByReceiverNumber":               "O",
            "validateQueryTraceByUid":                          "O",
            "validateQueryTraceByShelfLife":                    "O",
            "validateQueryTraceByInventoryItemNumber":          "O",
            "validateQueryAppliesToFracas":                     "O",
            "validateQueryConfigurationRequired":               "O",
            "validateQueryLineReplaceableUnit":                 "O",
            "validateQueryHazmatControlled":                    "O",
            "validateQueryMsdsNumber":                          "O",
            "validateQueryCotsItem":                            "O",
            "validateQuerySoftwareRequired":                    "O",
            "validateQuerySoftwareTypeNa":                      "O",
            "validateQuerySoftwareTypeCsc":                     "O",
            "validateQuerySoftwareTypeCsci":                    "O",
            "validateQueryWhoModified":                         "O",
            "validateQueryDateModifiedFromTo":                  "O",
            "validateQueryItemMake":                            "O",
            "validateQueryItemBuy":                             "O",
            "validateQueryItemCfeGfe":                          "O",
            "validateQueryInspRequired":                        "O",
            "validateQueryRiPlanningRequired":                  "O",
            "validateQuerySupplierPartNumber":                  "O",
            "validateQueryMfgPartNumber":                       "O",
            "validateQueryPrvntWoCloseOpenIp":                  "O",
            "validateQueryPrvntWoCloseOpenNc":                  "O",
            "validateQueryPrvntWoCloseMissingConfig":           "O",
            "validateQueryPrvntWoCloseIncompConfig":            "O",
            "validateQueryPrvntWoCloseDeviceConfig":            "O",
            "validateQueryPrvntWoCloseRoutedQty":               "O",
            "validateQueryItemTypeEng":                         "O",
            "validateQueryItemTypeManf":                        "O",
            "validateQueryItemTypePhantom":                     "O",
            "validateQueryItemTypeRepair":                      "O",
            "validateQueryProprietary":                         "O",
            "validateQueryTariffCode":                          "O",
            "validateQueryCountryCode":                         "O",
            "validateQueryDesignAuthority":                     "O",
            "validateQueryEndUsePartModelNumberLoginId":        "O",
            "validateQueryEmailReceipt":                        "O",
            "validateQueryAutoGenSnOff":                        "O",
            "validateQueryAutoGenSnScreen":                     "O",
            "validateQueryAutoGenSnInterface":                  "O",
            "validateQueryStartingSerialNumber":                "O",
            "validateQueryLastSerialNumberUsed":                "O",
            "validateQueryEndingSerialNumber":                  "O",
            "validateQuerySerialNumUniqnessPn":                 "O",
            "validateQuerySerialNumUniqnessSn":                 "O",
            "validateQuerySerialNumUniqnessFamily":             "O",
            "validateQueryPartFamily":                          "O",
            "validateQueryPatternNumber":                       "O",
            "validateQueryPromptCustSnInfo":                    "O",
            "validateQueryAllowQtyGreaterThanOne":              "O",
            "validateQueryManageByAssetNumber":                 "O",
            "validateQueryExternallyManaged":                   "O",
            "validateQueryAllowSnSpecialChars":                 "O",
            "validateQueryDurationOnlyLabel":                   "O",
            "validateQueryRevisionLabel":                       "O",
            "validateQueryTraceByLabel":                        "O",
            "validateQuerySoftwareTypeLabel":                   "O",
            "validateQueryRiPlanningLabel":                     "O",
            "validateQueryPItemTypeLabel":                      "O",
            "validateQueryItemTypeLabel":                       "O",
            "validateQueryExportControlLabel":                  "O",
            "validateQuerySnControlLabel":                      "O",
            "validateQueryAutoGenerateSerialNumbersLabel":      "O",
            "validateQuerySnUniqueControlLabel":                "O",
            "validateQuerySnMgmtPeriphLabel":                   "O",
            "lockPartNumber":                                   "F",
            "validatePartNumber":                               "O",
            "lockPartRevision":                                 "F",
            "validatePartRevision":                             "O",
            "lockPartIsOnHold":                                 "F",
            "validatePartIsOnHold":                             "O",
            "lockPartBuyer":                                    "F",
            "validatePartBuyer":                                "O",
            "lockPartPlanner":                                  "F",
            "validatePartPlanner":                              "O",
            "lockPartDesc":                                     "F",
            "validatePartDesc":                                 "O",
            "lockProdGroup":                                    "F",
            "validateProdGroup":                                "O",
            "lockProductSubgroup":                              "F",
            "validateProductSubgroup":                          "O",
            "lockDrawingNumber":                                "F",
            "validateDrawingNumber":                            "O",
            "lockMslLevel":                                     "F",
            "validateMslLevel":                                 "O",
            "lockPartCriticalityCode":                          "F",
            "validatePartCriticalityCode":                      "O",
            "lockUnitOfMeasure":                                "F",
            "validateUnitOfMeasure":                            "O",
            "lockCommRefNum":                                   "F",
            "validateCommRefNum":                               "O",
            "lockRecevingOpportunityCount":                     "F",
            "validateRecevingOpportunityCount":                 "O",
            "lockPartStdCost":                                  "F",
            "validatePartStdCost":                              "O",
            "lockModelNumber":                                  "F",
            "validateModelNumber":                              "O",
            "lockClassCode":                                    "F",
            "validateClassCode":                                "O",
            "lockInvCode":                                      "F",
            "validateInvCode":                                  "O",
            "lockPartGroup":                                    "F",
            "validatePartGroup":                                "O",
            "lockFactoryCode":                                  "F",
            "validateFactoryCode":                              "O",
            "lockRouteCodeSn":                                  "F",
            "validateRouteCodeSn":                              "O",
            "lockRouteNumber":                                  "F",
            "validateRouteNumber":                              "O",
            "lockNationalStockNumber":                          "F",
            "validateNationalStockNumber":                      "O",
            "lockManufacturingPlanRequired":                    "F",
            "validateManufacturingPlanRequired":                "O",
            "lockPlanningApprovalType":                         "F",
            "validatePlanningApprovalType":                     "O",
            "lockLimitEditUserToChangeInventoryStatusOnly":     "F",
            "validateLimitEditUserToChangeInventoryStatusOnly": "O",
            "lockTimeControlledItem":                           "F",
            "validateTimeControlledItem":                       "O",
            "lockLifeCycleDuration":                            "F",
            "validateLifeCycleDuration":                        "O",
            "lockShelfLife":                                    "F",
            "validateShelfLife":                                "O",
            "lockShelfLifeWarningDays":                         "F",
            "validateShelfLifeWarningDays":                     "O",
            "lockShelfLifeDaysWip":                             "F",
            "validateShelfLifeDaysWip":                         "O",
            "lockLifeLimitDays":                                "F",
            "validateLifeLimitDays":                            "O",
            "lockRequireManufactureDate":                       "F",
            "validateRequireManufactureDate":                   "O",
            "lockWarnDaysPastManufacture":                      "F",
            "validateWarnDaysPastManufacture":                  "O",
            "lockTemperatureControlledItem":                    "F",
            "validateTemperatureControlledItem":                "O",
            "lockRoomLifeMinutes":                              "F",
            "validateRoomLifeMinutes":                          "O",
            "lockRoomLifeWarningMinutes":                       "F",
            "validateRoomLifeWarningMinutes":                   "O",
            "lockCoolerLifeMinutes":                            "F",
            "validateCoolerLifeMinutes":                        "O",
            "lockMinimumWarmupMinutes":                         "F",
            "validateMinimumWarmupMinutes":                     "O",
            "lockRequalificationLimit":                         "F",
            "validateRequalificationLimit":                     "O",
            "lockSuppressMatAllocToHost":                       "F",
            "validateSuppressMatAllocToHost":                   "O",
            "lockCureType":                                     "F",
            "validateCureType":                                 "O",
            "lockTraceBySerialNumber":                          "F",
            "validateTraceBySerialNumber":                      "O",
            "lockTraceByHeatCode":                              "F",
            "validateTraceByHeatCode":                          "O",
            "lockTraceByLotCode":                               "F",
            "validateTraceByLotCode":                           "O",
            "lockTraceByTraceCode":                             "F",
            "validateTraceByTraceCode":                         "O",
            "lockTraceByDateCode":                              "F",
            "validateTraceByDateCode":                          "O",
            "lockTraceByWorkOrder":                             "F",
            "validateTraceByWorkOrder":                         "O",
            "lockTraceByReceiverNumber":                        "F",
            "validateTraceByReceiverNumber":                    "O",
            "lockTraceByUid":                                   "F",
            "validateTraceByUid":                               "O",
            "lockTraceByShelfLife":                             "F",
            "validateTraceByShelfLife":                         "O",
            "lockTraceByInventoryItemNumber":                   "F",
            "validateTraceByInventoryItemNumber":               "O",
            "lockItemType":                                     "F",
            "validateItemType":                                 "O",
            "lockAppliesToFracas":                              "F",
            "validateAppliesToFracas":                          "O",
            "lockConfigurationRequired":                        "F",
            "validateConfigurationRequired":                    "O",
            "lockLineReplaceableUnit":                          "F",
            "validateLineReplaceableUnit":                      "O",
            "lockHazmatControlled":                             "F",
            "validateHazmatControlled":                         "O",
            "lockMsdsNumber":                                   "F",
            "validateMsdsNumber":                               "O",
            "lockCotsItem":                                     "F",
            "validateCotsItem":                                 "O",
            "lockCustomerReportable":                           "F",
            "validateCustomerReportable":                       "O",
            "lockSoftwareRequired":                             "F",
            "validateSoftwareRequired":                         "O",
            "lockSoftwareType":                                 "F",
            "validateSoftwareType":                             "O",
            "validateDurationOnlyLabel":                        "O",
            "validateTraceByLabel":                             "O",
        };
    }

    setUiConfig( uiConfig ) {
        if (!uiConfig || Object.keys(uiConfig).length == 0) {
            uiConfig = this.defaultUiConfig();
        }
        this.uiConfig = uiConfig;
        this.originalUiConfig = angular.copy( uiConfig );
        this.uiConfigEdited = false;
    }

    // resetUiConfig(userData) {
    //     if (Object.keys(this.originalUiConfig).length > 0) {
    //         this.uiConfig = angular.copy(this.originalUiConfig);
    //     } else {
    //         this.uiConfig = this.defaultUiConfig();
    //         this.setDefaults(userData);
    //     }
    //     this.editedUiConfig = {};
    //     this.edited = false;
    //     this.saveDataDisable = true;
    // }
    // //used to set message on save
    // setEditedUiConfig(param, value) {
    //     this.editedUiConfig[param] = value;
    //     this.edited = true;
    //     this.saveDataDisable = false;
    // }

    // setUiConfigAndEditedType(param, value) {
    //     this.uiConfig[param] = value;
    //     this.setEditedUiConfig(param, value);
    // }

    // //if a param change needs to be called outside the current controller, the method is extended here.
    // //ex: "activation/general activation -- WCL - waiting close" disables activation/auto-assign/task plan,
    // //which in turn alters assignAuthorAfterTaskplan in activation/generalActivation
    // autoAssignTaskplanWclEdit() {
    //     if (this.uiConfig.autoAssignTaskplanWcl == 'F' && this.uiConfig.assignAuthorAfterTaskplan == 'T') {
    //         this.setUiConfigAndEditedType('assignAuthorAfterTaskplan', 'F');
    //     }
    // }

    // getSaveUiConfigReqDto() {
    //     let uiConfigReq = {};
    //     uiConfigReq.acItemMasterUiConfigPk = this.uiConfig.acItemMasterUiConfigPk ? this.uiConfig.acItemMasterUiConfigPk : 0;
    //     uiConfigReq.typeCode = this.uiConfig.typeCode;
    //     uiConfigReq.uiConfigRev = this.uiConfig.uiConfigRev;
    //     uiConfigReq.businessUnit = this.uiConfig.businessUnit;
    //     for (var prop in this.uiConfig) {
    //         // if (this.uiConfig[prop] != this.originalUiConfig[prop] ) {
    //         uiConfigReq[prop] = this.uiConfig[prop];
    //         // }
    //     }
    //     let params = {
    //         "uiConfig":    uiConfigReq,
    //         "newUiConfig": uiConfigReq.acItemMasterUiConfigPk ? false : true
    //     };
    //     return params;
    // }

    saveUiConfigCallback( savedUiConfig, newUiConfig ) {
        this.uiConfig = savedUiConfig;
        // if ( !newUiConfig ) {
        //     this.uiConfigListGridData[this.currentRecordIndex] = savedUiConfig;
        // } else {
        //     this.uiConfigListGridData.push( savedUiConfig );
        //     this.currentRecordIndex = this.uiConfigListGridData.length - 1;
        // }
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
    }

    static factory() {
        return new ItemMasterUiConfigDomain();
    }
}

export default ItemMasterUiConfigDomain;