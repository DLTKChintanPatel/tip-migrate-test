// LINT_TAG F67180C436CB8DCCA689E969D83E5F3C1C1D51E032762405B9145EBB906BB725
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

        this.validateUnAuthorizedAccess("ACfrmSecGroupMaint326", "NOT_AUTHORIZED");

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        super.activate();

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
            "acItemMasterUiConfigPk":                       0,
            "uiConfigRev":                                  0,
            "lockPartNumber":                               "F",
            "lockPartRevision":                             "F",
            "lockPartIsOnHold":                             "F",
            "lockPartBuyer":                                "F",
            "lockPartPlanner":                              "F",
            "lockPartDesc":                                 "F",
            "lockProdGroup":                                "F",
            "lockProductSubgroup":                          "F",
            "lockDrawingNumber":                            "F",
            "lockMslLevel":                                 "F",
            "lockPartCriticalityCode":                      "F",
            "lockUnitOfMeasure":                            "F",
            "lockCommRefNum":                               "F",
            "lockRecevingOpportunityCount":                 "F",
            "lockPartStdCost":                              "F",
            "lockModelNumber":                              "F",
            "lockClassCode":                                "F",
            "lockInvCode":                                  "F",
            "lockPartGroup":                                "F",
            "lockFactoryCode":                              "F",
            "lockRouteCodeSn":                              "F",
            "lockRouteNumber":                              "F",
            "lockNationalStockNumber":                      "F",
            "lockManufacturingPlanRequired":                "F",
            "lockPlanningApprovalType":                     "F",
            "lockLimitEditUserToChangeInventoryStatusOnly": "F",
            "lockTimeControlledItem":                       "F",
            "lockLifeCycleDuration":                        "F",
            "lockShelfLife":                                "F",
            "lockShelfLifeWarningDays":                     "F",
            "lockShelfLifeDaysWip":                         "F",
            "lockLifeLimitDays":                            "F",
            "lockRequireManufactureDate":                   "F",
            "lockWarnDaysPastManufacture":                  "F",
            "lockTemperatureControlledItem":                "F",
            "lockRoomLifeMinutes":                          "F",
            "lockRoomLifeWarningMinutes":                   "F",
            "lockCoolerLifeMinutes":                        "F",
            "lockMinimumWarmupMinutes":                     "F",
            "lockRequalificationLimit":                     "F",
            "lockSuppressMatAllocToHost":                   "F",
            "lockCureType":                                 "F",
            "lockTraceBySerialNumber":                      "F",
            "lockTraceByHeatCode":                          "F",
            "lockTraceByLotCode":                           "F",
            "lockTraceByTraceCode":                         "F",
            "lockTraceByDateCode":                          "F",
            "lockTraceByWorkOrder":                         "F",
            "lockTraceByReceiverNumber":                    "F",
            "lockTraceByUid":                               "F",
            "lockTraceByShelfLife":                         "F",
            "lockTraceByInventoryItemNumber":               "F",
            "lockItemType":                                 "F",
            "lockAppliesToFracas":                          "F",
            "lockConfigurationRequired":                    "F",
            "lockLineReplaceableUnit":                      "F",
            "lockHazmatControlled":                         "F",
            "lockMsdsNumber":                               "F",
            "lockCotsItem":                                 "F",
            "lockCustomerReportable":                       "F",
            "lockSoftwareRequired":                         "F",
            "lockSoftwareType":                             "F",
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
