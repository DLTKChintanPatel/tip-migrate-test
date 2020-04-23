// LINT_TAG 3A38DD95788659C090F4EF9928532C102FC6838651EC73854CB52C2C7974647D
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class AcSecurityGroupController extends ComponentController {
    constructor(name, dataService, acsecuritygroupdomain, acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = acsecuritygroupdomain;
        this.acsecuritygroupservice = acsecuritygroupservice;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    cancelSecurityGroup() {
        if (this.domain.newRecord) {
            if (this.domain.orignalSelectedData) {
                this.domain.saveCancel();
                this.domain.currentSelectedRecord = angular.copy(this.domain.orignalSelectedData);
                this.Scope.$broadcast('RECORD_CHANGED');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.currentSelectedRecord = angular.copy(this.domain.orignalSelectedData);
            this.Scope.$broadcast('RECORD_CHANGED');
        }
    }

    triggerSave() {
        this.Scope.$broadcast('SAVE_DATA');
    }

    saveSecurityGroup(record) {
        let params = {
            "isNewSecurityGroup": this.domain.newRecord,
            "securityGroup":      record,
            "businessUnit":       this.userData.businessUnit
        };

        this.dataService.saveOrUpdateSecurityGroup( params )
            .then( data => {
                $log.info( 'saveOrUpdateSecurityGroup: ', data );
                let message = data.data.message;
                if (message) {
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord = record;
                    this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( record );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        let params1 = {
                            "itemMasterUiConfig": this.defaultUiConfig()
                        };
                        params1.itemMasterUiConfig.securityGroup = this.domain.currentSelectedRecord.securityGroup;
                        this.dataService.updateItemMasterUiConfig(params1).then(result => result.data).then(data1 => {
                            if (data1.message) {
                                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        });
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = record;
                    }
                    this.domain.saveCancel();
                    this.Scope.$broadcast('RECORD_CHANGED');
                }
            } );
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
            "validateQueryActiveDeactive":                      "O",
            "validateQueryDateModifiedTo":                      "O",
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

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSecurityGroup();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SECURITY_GROUP);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }

    reactivateSegment() {
        let params = {
            "isNewSecurityGroup": false,
            "securityGroup":      this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit
        };
        params.securityGroup.RStatus = "A";

        this.dataService.saveOrUpdateSecurityGroup( params )
            .then( data => {
                $log.info( 'saveOrUpdateSecurityGroup: ', data );
                if (data.data.message ) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    deleteSecurityGroup() {
        let params = {
            "isNewSecurityGroup": false,
            "securityGroup":      this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit
        };
        params.securityGroup.RStatus = "I";

        this.dataService.saveOrUpdateSecurityGroup( params )
            .then( data => {
                $log.info( 'saveOrUpdateSecurityGroup: ', data );
                if (data.data.message ) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    addSecurityGroup() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.Scope.$broadcast('CREATE_DATA');
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
        this.Scope.$broadcast('RECORD_CHANGED');
    }

    navToFormViewTab() {
        this.$state.go('app.accesscontrol.acsecuritygroup.acsecuritygroupsecurityview');
    }

    navToQueryTab() {
        this.$state.go('app.accesscontrol.acsecuritygroup.acsecuritygroupquery');
    }
}
export default AcSecurityGroupController;