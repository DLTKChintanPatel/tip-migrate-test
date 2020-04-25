// LINT_TAG C5E6836C8C98286690B6CDC58BE36441410021EF78C870F99A3FE4634E5ED7AD
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openFactoryFindForm } from '../../../common/factoryFindForm/factoryFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';
import { openPartCriticalityFindForm } from '../../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterPartNumber extends ItemMasterController {
    constructor(itemMasterPartNumberService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, itemmasteruiconfigdomain, messageDialogBoxService) {
        super('itemMasterPartNumber', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterPartNumberService = itemMasterPartNumberService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;
        this.isFromUIConfig = false;

        var self = this;

        if (this.$state.current.name.includes('uiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.itemmasteruiconfigdomain = itemmasteruiconfigdomain;
            this.updateUiConfigFromUiConfig();
        }

        $scope.$on('tip:logout', () => {
            $log.info("itemMasterPartNumber tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('UPDATE_UI_CONFIG', () => {
            this.updateUiConfigFromUiConfig();
        });

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('UPDATE_DOMAIN_OBJ', function (event, arg) {
            self.updateDomainItemMasterObjectOnTabChange();
        });

        $scope.$on('CREATE_NEW_RECORD', function (event, arg) {
            self.createNewRecord();
            setTimeout(function () {
                $("#partNumber").focus();
            }, 300);
        });

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function (event, arg) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        });

        $scope.$on( 'LOAD_ITEM_MASTER_HOLD_DATA', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        this.mslLevelArray = [ '', '1', '2', '3', '3a', '4', '5', '5a', '6' ];

        this.cureTypeArray = [
            {
                "displayValue": this.getVariMessage('N_A'),
                "displayKey":   'N/A'
            },
            {
                "displayValue": this.getVariMessage('SINGLE_CURE'),
                "displayKey":   'Single Cure'
            },
            {
                "displayValue": this.getVariMessage('MULTIPLE_CURE'),
                "displayKey":   'Multiple Cure'
            },
        ];

        this.itemTypeArray = [
            {
                "displayValue": this.getVariMessage('ENGINEERING'),
                "displayKey":   'E'
            },
            {
                "displayValue": this.getVariMessage('MANUFACTURING'),
                "displayKey":   'M'
            },
            {
                "displayValue": this.getVariMessage('PHANTOM'),
                "displayKey":   'P'
            },
            {
                "displayValue": this.getVariMessage('REPAIR'),
                "displayKey":   'R'
            },
        ];

        this.softwareTypeArray = [
            {
                "displayValue": this.getVariMessage('N_A'),
                "displayKey":   'N'
            },
            {
                "displayValue": this.getVariMessage('CSC'),
                "displayKey":   'C'
            },
            {
                "displayValue": this.getVariMessage('CSCI'),
                "displayKey":   'I'
            }
        ];

        if (this.isFromUIConfig && this.userData.isWebAdmin) {
            this.itemmasterdomain.accessType = 'E';
        }

        this.itemmasterdomain.createNewDisable = false;
        this.itemmasterdomain.deleteDisable = false;

        this.isDataModified = false;

        this.initUISortingOptions();
        this.getSnSetUp();
        if (!this.isFromUIConfig) {
            this.getUiConfig();
        }
    }

    updateUiConfigFromUiConfig () {
        this.domain.clear();
        this.domain.setUiConfig(this.itemmasteruiconfigdomain.uiConfig);
        this.domain.uiConfigObject = this.itemmasteruiconfigdomain.uiConfig;
        this.uiConfig = this.domain.uiConfigObject;
        this.loadDataOnScreen();
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        if (!this.itemmasteruiconfigdomain.securityGroup) {
            return;
        }
        //First save NC Type then use new revision of NC type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveUiConfig().then(success => {
        // if (success) {
        this.domain.setUiConfig(this.itemmasteruiconfigdomain.uiConfig);
        this.domain.uiConfigObject = this.itemmasteruiconfigdomain.uiConfig;
        this.uiConfig = this.domain.uiConfigObject;
        // this.updateRecordsToElementsRelation();
        let uiConfigRev = this.uiConfig.uiConfigRev;
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let revisionView = this.getViewWithoutDataSources(this.revisionView);
        let durationView = this.getViewWithoutDataSources(this.durationView);
        let traceView = this.getViewWithoutDataSources(this.traceView);
        let extraView = this.getViewWithoutDataSources(this.extraView);

        let uiLayout = {
            "generalView":  generalView,
            "revisionView": revisionView,
            "durationView": durationView,
            "traceView":    traceView,
            "extraView":    extraView,
        };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   `${this.name}:${this.itemmasteruiconfigdomain.securityGroup}`,
            "typeCode":     "IM",
            "typeRev":      uiConfigRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element('#warningMessNcIdent').modal('show');
            }
        });
        // }
        // });
    }

    getUiConfig () {
        let params = {
            "securityGroup": this.userData.primarySecurityGroup
        };
        this.dataService.getItemMasterUiConfig(params).then(result => result.data).then(data => {
            if (data.itemMasterUiConfig) {
                this.uiConfig = data.itemMasterUiConfig;
            } else {
                this.installMock();
            }
            this.loadDataOnScreen();
        });
    }

    installMock() {
        this.uiConfig = {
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

    loadDataOnScreen() {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy(this.itemmasterdomain.modifiedItemMasterRecord) : angular.copy(this.itemmasterdomain.selectedListRow);
        if (this.itemmasterdomain.recordCreationInProcess) {
            this.createNewRecord();
        }
        if (this.itemMasterRecord) {
            this.critDate = this.dateToFrmtDateDetailed(this.itemMasterRecord.critDate);
            this.dateModified = this.itemMasterRecord.dateModified ? this.frmtDateToDate(this.itemMasterRecord.dateModified) : null;
            this.updateHeaderInfo(this.itemMasterRecord);
        } else {
            this.itemMasterRecord = {};
        }
        this.loadUILayout();
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    manageScreenAccess() {
        this.isScreenReadOnly = false;
        if (this.isFromUIConfig) {
            this.isScreenReadOnly = true;
        }
        this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedItemMasterRecord || this.itemmasterdomain.recordCreationInProcess ? false : true;
        if (this.itemmasterdomain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.itemmasterdomain.deleteDisable = true;
            if (this.itemmasterdomain.accessType != "E") {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            }
        } else if (this.itemmasterdomain.modifiedItemMasterRecord) {
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
        }
        if (!this.isFromUIConfig) {
            this.handleBUSynchronizationParam();
        }
    }

    convertStringToBoolean(property) {
        return property == "T" ? true : false;
    }

    convertBooleanPropertiesToString(property) {
        return property == true ? "T" : "F";
    }

    handleBUSynchronizationParam() {
        this.syncFieldEnabled = false;
        if (this.itemMasterRecord) {
            if (this.userData.businessUnit != this.itemMasterRecord.businessUnit && this.itemMasterRecord.RStatus == "A"
                && this.userData.businessUnitObj.buIsMasterBu == "T" && this.itemmasterdomain.buObject.allowMassUpdateItemMaster == "T"
                && this.itemmasterdomain.accessType == "E") {
                this.syncFieldEnabled = true;
            } else if (this.userData.businessUnit == this.itemMasterRecord.businessUnit && this.itemMasterRecord.RStatus == "A" && this.itemmasterdomain.accessType == "E") {
                this.syncFieldEnabled = true;
            }
        }
    }

    updateDomainItemMasterObjectOnTabChange() {
        if (this.itemMasterRecord) {
            if (this.isDataModified && (!this.isScreenReadOnly || this.syncFieldEnabled)) {
                // this.assignBooleanFieldToStringProperty();
                // this.itemMasterRecord.dateExpires = this.dateToFrmtDate( this.itemMasterRecord.dateExpires );
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? this.itemmasterdomain.modifiedItemMasterRecord : null;
            }
        }
    }

    dataChanged() {
        if (!this.dataLoading && (!this.isScreenReadOnly || this.syncFieldEnabled)) {
            this.isDataModified = true;
            this.itemmasterdomain.saveDataDisable = false;
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
            if (this.lookUpUIElementById) {
                this.enableDisableFields();
            }
        }
    }

    createNewRecord() {
        this.dataLoading = false;
        this.itemmasterdomain.deleteDisable = true;
        this.itemmasterdomain.createNewDisable = true;
        this.itemMasterRecord = {};
        this.itemMasterRecord.RStatus = "A";
        this.itemMasterRecord.rStatus = "A";
        this.itemMasterRecord.partNumber = "";
        this.itemMasterRecord.partRevision = "";
        this.itemMasterRecord.partDesc = "";
        this.itemMasterRecord.partCriticalityCode = "";
        this.itemMasterRecord.unitOfMeasure = "";
        this.itemMasterRecord.commRefNum = "";
        this.itemMasterRecord.receivingOpportunityCount = 1;
        this.itemMasterRecord.partStdCost = null;
        this.itemMasterRecord.classCode = "";
        this.itemMasterRecord.invCode = "";
        this.itemMasterRecord.partGroup = "";
        this.itemMasterRecord.factoryCode = "";
        this.itemMasterRecord.routeCodeSn = "";
        this.itemMasterRecord.routingNumber = null;
        this.itemMasterRecord.nationalStockNumber = "";
        this.itemMasterRecord.partBuyer = "";
        this.itemMasterRecord.partPlanner = "";
        this.itemMasterRecord.productGroup = "";
        this.itemMasterRecord.productSubgroup = "";
        this.itemMasterRecord.drawingNumber = "";
        this.itemMasterRecord.mslLevel = '1';
        this.itemMasterRecord.timeControlledItem = "F";
        this.itemMasterRecord.lifeCycleDuration = null;
        this.itemMasterRecord.traceBySerialNumber = "F";
        this.itemMasterRecord.traceByLotCode = "F";
        this.itemMasterRecord.traceByDateCode = "F";
        this.itemMasterRecord.traceByReceiverNumber = "F";
        this.itemMasterRecord.traceByShelfLife = "F";
        this.itemMasterRecord.traceByHeatCode = "F";
        this.itemMasterRecord.traceByWorkOrder = "F";
        this.itemMasterRecord.traceByTraceCode = "F";
        this.itemMasterRecord.traceByUid = "F";
        this.itemMasterRecord.traceByInventoryItemNumber = "F";
        this.itemMasterRecord.shelfLife = 0;
        this.itemMasterRecord.itemType = "E";
        this.itemMasterRecord.appliesToFracas = "F";
        this.itemMasterRecord.hazmatControlled = "F";
        this.itemMasterRecord.softwareRequired = "F";
        this.itemMasterRecord.configurationRequired = "F";
        this.itemMasterRecord.msdsNumber = "";
        this.itemMasterRecord.softwareType = "N";
        this.itemMasterRecord.lineReplaceableUnit = "F";
        this.itemMasterRecord.cotsItem = "F";
        this.itemMasterRecord.customerReportable = "F";
        this.itemMasterRecord.autoGenSerialNumber = "O";
        this.itemMasterRecord.serialNumberUniqueness = "P";// Based on SNSETUP
        this.itemMasterRecord.startingSerialNumber = "";
        this.itemMasterRecord.lastSerialNumberUsed = "";
        this.itemMasterRecord.endingSerialNumber = "";
        this.itemMasterRecord.patternNumber = "";
        this.itemMasterRecord.promptCustSnInfo = "F";
        this.itemMasterRecord.allowQtyGreaterThanOne = "F";
        this.itemMasterRecord.externallyManaged = "F";
        this.itemMasterRecord.manageByAssetNumber = "F";
        this.itemMasterRecord.allowSnSpecialChars = "F";
        this.itemMasterRecord.allowDupLlForAQty = "F";
        this.itemMasterRecord.allowDupLlForQty = null;
        this.itemMasterRecord.proprietary = "F";
        this.itemMasterRecord.countryCode = "";
        this.itemMasterRecord.tariffCode = "";
        this.itemMasterRecord.designAuthority = "";
        this.itemMasterRecord.prvntWoCloseOpenIp = this.userData.businessUnitObj.prvntWoCloseOpenIp;
        this.itemMasterRecord.prvntWoCloseOpenNc = this.userData.businessUnitObj.prvntWoCloseOpenNc;
        this.itemMasterRecord.prvntWoCloseMissingConfig = this.userData.businessUnitObj.prvntWoCloseMissingConfig;
        this.itemMasterRecord.prvntWoCloseIncompConfig = this.userData.businessUnitObj.prvntWoCloseIncompConfig;
        this.itemMasterRecord.prvntWoCloseDeviceConfig = this.userData.businessUnitObj.prvntWoCloseDeviceConfig;
        this.itemMasterRecord.prvntWoCloseRoutedQty = this.userData.businessUnitObj.prvntWoCloseRoutedQty;
        this.itemMasterRecord.classKDefectLimit = 0;
        this.itemMasterRecord.excessiveReworkLimit = 0;
        this.itemMasterRecord.excessiveDeliddingLimit = 0;
        this.itemMasterRecord.itemMake = "T";
        this.itemMasterRecord.itemBuy = "F";
        this.itemMasterRecord.itemCfeGfe = "F";
        this.itemMasterRecord.riPlanningRequired = "F";
        this.itemMasterRecord.inspRequired = "T";
        this.itemMasterRecord.partIsOnHold = "F";
        this.itemMasterRecord.released = "F";
        this.itemMasterRecord.dateModified = null;
        this.itemMasterRecord.whoModified = this.userData.loginId;
        this.itemMasterRecord.businessUnit = this.userData.businessUnit;
        this.itemMasterRecord.gitemMasterPk = 0;
        this.itemMasterRecord.cureType = 'N/A';
        this.itemMasterRecord.requalificationLimit = 0;
        this.itemMasterRecord.tcmOverConsumptionVld = "N";
        this.itemMasterRecord.sendBuyerMatOverConsNotif = "F";
        this.itemMasterRecord.requireManufactureDate = "F";
        this.itemMasterRecord.warnDaysPastManufacture = 0;
        this.itemMasterRecord.suppressMatAllocToHost = "F";
        this.itemMasterRecord.lifeLimitDays = 0;
        this.setSerialNumberUniquess();
        this.updateHeaderInfo(this.itemMasterRecord);
        this.dataChanged();
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (receiving) {
                    view.map(function (i) {
                        if (i.isLocked) {
                            i.isLocked = false;
                            self.updateUiConfig(self);
                        }
                    });
                    receiving = false;
                }
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.generalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsRevisionView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.revisionView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsDurationView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.durationView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsTraceView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.traceView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsExtraView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.extraView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        if (!this.userData.isWebAdmin || !this.isFromUIConfig) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true,
            };
            this.sortableOptionsGeneralView = {
                "disabled": true,
            };
            this.sortableOptionsRevisionView = {
                "disabled": true,
            };
            this.sortableOptionsDurationView = {
                "disabled": true,
            };
            this.sortableOptionsTraceView = {
                "disabled": true,
            };
            this.sortableOptionsExtraView = {
                "disabled": true
            };
        }
    }

    updateViews() {
        $log.info('updateViews');
        // this.formatDate();
        // this.populateCodes(this.lookUpUIElementById);
        this.itemMasterRecordOrig = angular.copy(this.itemMasterRecord);
        this.assignViewDataSources(this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.adminDrawerView);
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus) {
        this.setIsStatusViewOnly(true, canEditThisStatus);
        // $('#ncSummary').attr('contenteditable', false);
        // setTimeout(()=>{
        //     if (this.customDataDivArray) {
        //         this.customDataDivArray.map(e =>{
        //             $("#" + e).attr('contenteditable', false);
        //         });
        //     }
        // });
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.adminDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        // if (this.ncData.message) {
        //     this.warningMessage = this.ncData.message;
        //     angular.element('#warningMessNcIdent').modal('show');
        // }
    }

    isElementValid(element) {
        $log.info("isElementValid --> " + element);

        if (element.isRequired &&
            ((element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.itemMasterRecord[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.itemMasterRecord[element.bindValue] == undefined || this.itemMasterRecord[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && (this.itemMasterRecord[element.bindValue] == undefined || this.itemMasterRecord[element.bindValue] < element.minimum))
                    )))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
                }
                this.focusId = element.id;
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
    }

    validateRequiredFields() {
        return this.$q((resolve, reject) => {
            this.validData = true;
            this.focusId = "";

            this.generalView.forEach(element => {
                this.isElementValid(element);
            });

            this.revisionView.forEach(element => {
                this.isElementValid(element);
            });

            this.durationView.forEach(element => {
                this.isElementValid(element);
            });

            this.traceView.forEach(element => {
                this.isElementValid(element);
            });

            this.extraView.forEach(element => {
                this.isElementValid(element);
            });

            if (!this.validData) {
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    resolve(false);
                });
            } else {
                resolve(true);
            }
        });
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        //let self = this;
        this.defaultUiFields();
        let securityGroup;
        if (this.isFromUIConfig) {
            securityGroup = this.itemmasteruiconfigdomain.securityGroup;
        } else {
            securityGroup = this.userData.primarySecurityGroup;
        }
        // let loadCustomElementPromise = this.loadCustomElements();
        // Promise.all([ loadCustomElementPromise ]).then(() => {
        Promise.resolve([]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   `${this.name}:${securityGroup}`,
                "typeCode":     'IM',
                "typeRev":      this.uiConfig ? this.uiConfig.uiConfigRev : 1,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.revisionView, uiLayoutObj.durationView, uiLayoutObj.traceView, uiLayoutObj.extraView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.adminDrawerView ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.revisionView) {
                            this.revisionView = this.mergeUiLayout(uiLayoutObj.revisionView, this.revisionView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.durationView) {
                            this.durationView = this.mergeUiLayout(uiLayoutObj.durationView, this.durationView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.traceView) {
                            this.traceView = this.mergeUiLayout(uiLayoutObj.traceView, this.traceView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.extraView) {
                            this.extraView = this.mergeUiLayout(uiLayoutObj.extraView, this.extraView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                }
                this.assignViewDataSources(this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.adminDrawerView);
                let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.adminDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.manageScreenAccess();
                this.enableDisableFields();
                if (this.isFromUIConfig) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                }
                // this.loadCustomElementsData();
                this.updateViews();
                // this.showHideQtySection();
            });
        });
    }

    // Look at code starting from here on Friday
    /** Set element state based on NC type */
    setElementState(element, readOnlyValue, validateValue, forceRequired) {
        if (readOnlyValue == 'T' || this.isScreenReadOnly || !this.itemMasterRecord || Object.keys(this.itemMasterRecord).length == 0) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = false;
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.itemmasterdomain.accessType != 'E';

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView.length; i++) {
                let hiddenElement = this.adminDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.generalView = this.generalView.filter(function (el) {
                    return el.id != element;
                });
                this.revisionView = this.revisionView.filter(function (el) {
                    return el.id != element;
                });
                this.durationView = this.durationView.filter(function (el) {
                    return el.id != element;
                });
                this.traceView = this.traceView.filter(function (el) {
                    return el.id != element;
                });
                this.extraView = this.extraView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    /** Set element state based on NC type */
    setElementStateSyncField(element, readOnlyValue, validateValue, forceRequired) {
        if (readOnlyValue == 'T' || (this.isScreenReadOnly && !this.syncFieldEnabled) || !this.itemMasterRecord || Object.keys(this.itemMasterRecord).length == 0) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = false;
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.itemmasterdomain.accessType != 'E';

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView.length; i++) {
                let hiddenElement = this.adminDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.generalView = this.generalView.filter(function (el) {
                    return el.id != element;
                });
                this.revisionView = this.revisionView.filter(function (el) {
                    return el.id != element;
                });
                this.durationView = this.durationView.filter(function (el) {
                    return el.id != element;
                });
                this.traceView = this.traceView.filter(function (el) {
                    return el.id != element;
                });
                this.extraView = this.extraView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        this.setElementState("partNumber", !this.itemMasterRecord ? "T" : (this.itemMasterRecord.gitemMasterPk > 0 ? "T" : this.uiConfig.lockPartNumber), this.uiConfig.validatePartNumber, "F");
        this.setElementState("partRevision", this.uiConfig.lockPartRevision, this.uiConfig.validatePartRevision, "F");
        this.setElementState("partIsOnHold", this.uiConfig.lockPartIsOnHold, this.uiConfig.validatePartIsOnHold, "F");
        this.setElementState("partBuyer", this.uiConfig.lockPartBuyer, this.uiConfig.validatePartBuyer, "F");
        this.setElementState("partPlanner", this.uiConfig.lockPartPlanner, this.uiConfig.validatePartPlanner, "F");
        this.setElementState("partDesc", this.uiConfig.lockPartDesc, this.uiConfig.validatePartDesc, "F");
        this.setElementState("prodGroup", this.uiConfig.lockProdGroup, this.uiConfig.validateProdGroup, "F");
        this.setElementState("productSubgroup", this.uiConfig.lockProductSubgroup, this.uiConfig.validateProductSubgroup, "F");
        this.setElementStateSyncField("drawingNumber", this.uiConfig.lockDrawingNumber, this.uiConfig.validateDrawingNumber, "F");
        this.setElementState("mslLevel", this.uiConfig.lockMslLevel, this.uiConfig.validateMslLevel, "F");
        this.setElementState("partCriticalityCode", this.uiConfig.lockPartCriticalityCode, this.uiConfig.validatePartCriticalityCode, "F");
        this.setElementState("unitOfMeasure", this.uiConfig.lockUnitOfMeasure, this.uiConfig.validateUnitOfMeasure, "F");
        this.setElementState("commRefNum", this.uiConfig.lockCommRefNum, this.uiConfig.validateCommRefNum, "F");
        this.setElementState("recevingOpportunityCount", this.uiConfig.lockRecevingOpportunityCount, this.uiConfig.validateRecevingOpportunityCount, "F");
        this.setElementState("partStdCost", this.uiConfig.lockPartStdCost, this.uiConfig.validatePartStdCost, "F");
        this.setElementState("modelNumber", this.uiConfig.lockModelNumber, this.uiConfig.validateModelNumber, "F");
        this.setElementState("classCode", this.uiConfig.lockClassCode, this.uiConfig.validateClassCode, "F");
        this.setElementStateSyncField("invCode", this.uiConfig.lockInvCode, this.uiConfig.validateInvCode, "F");
        this.setElementStateSyncField("partGroup", this.uiConfig.lockPartGroup, this.uiConfig.validatePartGroup, "F");
        this.setElementState("factoryCode", this.uiConfig.lockFactoryCode, this.uiConfig.validateFactoryCode, "F");
        this.setElementState("routeCodeSn", this.uiConfig.lockRouteCodeSn, this.uiConfig.validateRouteCodeSn, "F");
        this.setElementState("routeNumber", this.uiConfig.lockRouteNumber, this.uiConfig.validateRouteNumber, "F");
        this.setElementState("nationalStockNumber", this.uiConfig.lockNationalStockNumber, this.uiConfig.validateNationalStockNumber, "F");
        this.setElementState("manufacturingPlanRequired", this.uiConfig.lockManufacturingPlanRequired, this.uiConfig.validateManufacturingPlanRequired, "F");
        this.setElementState("planningApprovalType", this.domain.headerData.manufacturingPlanRequired == 'no' ? "T" : this.uiConfig.lockPlanningApprovalType, this.uiConfig.validatePlanningApprovalType, "F");
        this.setElementState("limitEditUserToChangeInventoryStatusOnly", this.uiConfig.lockLimitEditUserToChangeInventoryStatusOnly, this.uiConfig.validateLimitEditUserToChangeInventoryStatusOnly, "F");
        this.setElementState("timeControlledItem", this.uiConfig.lockTimeControlledItem, this.uiConfig.validateTimeControlledItem, "F");
        this.setElementState("lifeCycleDuration", this.uiConfig.lockLifeCycleDuration, this.uiConfig.validateLifeCycleDuration, "F");
        this.setElementState("shelfLife", this.uiConfig.lockShelfLife, this.uiConfig.validateShelfLife, "F");
        this.setElementState("shelfLifeWarningDays", this.uiConfig.lockShelfLifeWarningDays, this.uiConfig.validateShelfLifeWarningDays, "F");
        this.setElementState("shelfLifeDaysWip", this.uiConfig.lockShelfLifeDaysWip, this.uiConfig.validateShelfLifeDaysWip, "F");
        this.setElementState("lifeLimitDays", this.uiConfig.lockLifeLimitDays, this.uiConfig.validateLifeLimitDays, "F");
        this.setElementState("requireManufactureDate", this.uiConfig.lockRequireManufactureDate, this.uiConfig.validateRequireManufactureDate, "F");
        this.setElementState("warnDaysPastManufacture", this.uiConfig.lockWarnDaysPastManufacture, this.uiConfig.validateWarnDaysPastManufacture, "F");
        this.setElementState("temperatureControlledItem", this.uiConfig.lockTemperatureControlledItem, this.uiConfig.validateTemperatureControlledItem, "F");
        this.setElementState("roomLifeMinutes", this.uiConfig.lockRoomLifeMinutes, this.uiConfig.validateRoomLifeMinutes, "F");
        this.setElementState("roomLifeWarningMinutes", this.uiConfig.lockRoomLifeWarningMinutes, this.uiConfig.validateRoomLifeWarningMinutes, "F");
        this.setElementState("coolerLifeMinutes", this.uiConfig.lockCoolerLifeMinutes, this.uiConfig.validateCoolerLifeMinutes, "F");
        this.setElementState("minimumWarmupMinutes", this.uiConfig.lockMinimumWarmupMinutes, this.uiConfig.validateMinimumWarmupMinutes, "F");
        this.setElementState("requalificationLimit", this.uiConfig.lockRequalificationLimit, this.uiConfig.validateRequalificationLimit, "F");
        this.setElementState("suppressMatAllocToHost", this.uiConfig.lockSuppressMatAllocToHost, this.uiConfig.validateSuppressMatAllocToHost, "F");
        this.setElementState("cureType", this.uiConfig.lockCureType, this.uiConfig.validateCureType, "F");
        this.setElementState("traceBySerialNumber", this.uiConfig.lockTraceBySerialNumber, this.uiConfig.validateTraceBySerialNumber);
        this.setElementState("traceByHeatCode", this.uiConfig.lockTraceByHeatCode, this.uiConfig.validateTraceByHeatCode);
        this.setElementState("traceByLotCode", this.uiConfig.lockTraceByLotCode, this.uiConfig.validateTraceByLotCode);
        this.setElementState("traceByTraceCode", this.uiConfig.lockTraceByTraceCode, this.uiConfig.validateTraceByTraceCode);
        this.setElementState("traceByDateCode", this.uiConfig.lockTraceByDateCode, this.uiConfig.validateTraceByDateCode);
        this.setElementState("traceByWorkOrder", this.uiConfig.lockTraceByWorkOrder, this.uiConfig.validateTraceByWorkOrder);
        this.setElementState("traceByReceiverNumber", this.uiConfig.lockTraceByReceiverNumber, this.uiConfig.validateTraceByReceiverNumber);
        this.setElementState("traceByUid", this.uiConfig.lockTraceByUid, this.uiConfig.validateTraceByUid);
        this.setElementState("traceByShelfLife", this.uiConfig.lockTraceByShelfLife, this.uiConfig.validateTraceByShelfLife);
        this.setElementState("traceByInventoryItemNumber", this.uiConfig.lockTraceByInventoryItemNumber, this.uiConfig.validateTraceByInventoryItemNumber);
        this.setElementState("itemType", this.uiConfig.lockItemType, this.uiConfig.validateItemType, "F");
        this.setElementState("appliesToFracas", this.uiConfig.lockAppliesToFracas, this.uiConfig.validateAppliesToFracas, "F");
        this.setElementState("configurationRequired", this.uiConfig.lockConfigurationRequired, this.uiConfig.validateConfigurationRequired, "F");
        this.setElementState("lineReplaceableUnit", this.uiConfig.lockLineReplaceableUnit, this.uiConfig.validateLineReplaceableUnit, "F");
        this.setElementState("hazmatControlled", this.uiConfig.lockHazmatControlled, this.uiConfig.validateHazmatControlled, "F");
        this.setElementState("msdsNumber", this.uiConfig.lockMsdsNumber, this.uiConfig.validateMsdsNumber, "F");
        this.setElementState("cotsItem", this.uiConfig.lockCotsItem, this.uiConfig.validateCotsItem, "F");
        this.setElementState("customerReportable", this.uiConfig.lockCustomerReportable, this.uiConfig.validateCustomerReportable, "F");
        this.setElementState("softwareRequired", this.uiConfig.lockSoftwareRequired, this.uiConfig.validateSoftwareRequired, "F");
        this.setElementState("softwareType", this.uiConfig.lockSoftwareType, this.uiConfig.validateSoftwareType, "F");

        this.setElementState("durationOnlyLabel", "F", this.uiConfig.validateDurationOnlyLabel, "F");
        this.setElementState("traceByLabel", "F", this.uiConfig.validateTraceByLabel, "F");
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateUiConfig(scope) {
        let self = scope;
        // self.updateCustomElementValidations(self);

        self.uiConfig.lockPartNumber = self.lookUpUIElementById.partNumber.isLocked ? "T" : "F";
        self.uiConfig.validatePartNumber = self.lookUpUIElementById.partNumber.validationType;
        self.uiConfig.lockPartRevision = self.lookUpUIElementById.partRevision.isLocked ? "T" : "F";
        self.uiConfig.validatePartRevision = self.lookUpUIElementById.partRevision.validationType;
        self.uiConfig.lockPartIsOnHold = self.lookUpUIElementById.partIsOnHold.isLocked ? "T" : "F";
        self.uiConfig.validatePartIsOnHold = self.lookUpUIElementById.partIsOnHold.validationType;
        self.uiConfig.lockPartBuyer = self.lookUpUIElementById.partBuyer.isLocked ? "T" : "F";
        self.uiConfig.validatePartBuyer = self.lookUpUIElementById.partBuyer.validationType;
        self.uiConfig.lockPartPlanner = self.lookUpUIElementById.partPlanner.isLocked ? "T" : "F";
        self.uiConfig.validatePartPlanner = self.lookUpUIElementById.partPlanner.validationType;
        self.uiConfig.lockPartDesc = self.lookUpUIElementById.partDesc.isLocked ? "T" : "F";
        self.uiConfig.validatePartDesc = self.lookUpUIElementById.partDesc.validationType;
        self.uiConfig.lockProdGroup = self.lookUpUIElementById.prodGroup.isLocked ? "T" : "F";
        self.uiConfig.validateProdGroup = self.lookUpUIElementById.prodGroup.validationType;
        self.uiConfig.lockProductSubgroup = self.lookUpUIElementById.productSubgroup.isLocked ? "T" : "F";
        self.uiConfig.validateProductSubgroup = self.lookUpUIElementById.productSubgroup.validationType;
        self.uiConfig.lockDrawingNumber = self.lookUpUIElementById.drawingNumber.isLocked ? "T" : "F";
        self.uiConfig.validateDrawingNumber = self.lookUpUIElementById.drawingNumber.validationType;
        self.uiConfig.lockMslLevel = self.lookUpUIElementById.mslLevel.isLocked ? "T" : "F";
        self.uiConfig.validateMslLevel = self.lookUpUIElementById.mslLevel.validationType;
        self.uiConfig.lockPartCriticalityCode = self.lookUpUIElementById.partCriticalityCode.isLocked ? "T" : "F";
        self.uiConfig.validatePartCriticalityCode = self.lookUpUIElementById.partCriticalityCode.validationType;
        self.uiConfig.lockUnitOfMeasure = self.lookUpUIElementById.unitOfMeasure.isLocked ? "T" : "F";
        self.uiConfig.validateUnitOfMeasure = self.lookUpUIElementById.unitOfMeasure.validationType;
        self.uiConfig.lockCommRefNum = self.lookUpUIElementById.commRefNum.isLocked ? "T" : "F";
        self.uiConfig.validateCommRefNum = self.lookUpUIElementById.commRefNum.validationType;
        self.uiConfig.lockRecevingOpportunityCount = self.lookUpUIElementById.recevingOpportunityCount.isLocked ? "T" : "F";
        self.uiConfig.validateRecevingOpportunityCount = self.lookUpUIElementById.recevingOpportunityCount.validationType;
        self.uiConfig.lockPartStdCost = self.lookUpUIElementById.partStdCost.isLocked ? "T" : "F";
        self.uiConfig.validatePartStdCost = self.lookUpUIElementById.partStdCost.validationType;
        self.uiConfig.lockModelNumber = self.lookUpUIElementById.modelNumber.isLocked ? "T" : "F";
        self.uiConfig.validateModelNumber = self.lookUpUIElementById.modelNumber.validationType;
        self.uiConfig.lockClassCode = self.lookUpUIElementById.classCode.isLocked ? "T" : "F";
        self.uiConfig.validateClassCode = self.lookUpUIElementById.classCode.validationType;
        self.uiConfig.lockInvCode = self.lookUpUIElementById.invCode.isLocked ? "T" : "F";
        self.uiConfig.validateInvCode = self.lookUpUIElementById.invCode.validationType;
        self.uiConfig.lockPartGroup = self.lookUpUIElementById.partGroup.isLocked ? "T" : "F";
        self.uiConfig.validatePartGroup = self.lookUpUIElementById.partGroup.validationType;
        self.uiConfig.lockFactoryCode = self.lookUpUIElementById.factoryCode.isLocked ? "T" : "F";
        self.uiConfig.validateFactoryCode = self.lookUpUIElementById.factoryCode.validationType;
        self.uiConfig.lockRouteCodeSn = self.lookUpUIElementById.routeCodeSn.isLocked ? "T" : "F";
        self.uiConfig.validateRouteCodeSn = self.lookUpUIElementById.routeCodeSn.validationType;
        self.uiConfig.lockRouteNumber = self.lookUpUIElementById.routeNumber.isLocked ? "T" : "F";
        self.uiConfig.validateRouteNumber = self.lookUpUIElementById.routeNumber.validationType;
        self.uiConfig.lockNationalStockNumber = self.lookUpUIElementById.nationalStockNumber.isLocked ? "T" : "F";
        self.uiConfig.validateNationalStockNumber = self.lookUpUIElementById.nationalStockNumber.validationType;
        self.uiConfig.lockManufacturingPlanRequired = self.lookUpUIElementById.manufacturingPlanRequired.isLocked ? "T" : "F";
        self.uiConfig.validateManufacturingPlanRequired = self.lookUpUIElementById.manufacturingPlanRequired.validationType;
        self.uiConfig.lockPlanningApprovalType = self.lookUpUIElementById.planningApprovalType.isLocked ? "T" : "F";
        self.uiConfig.validatePlanningApprovalType = self.lookUpUIElementById.planningApprovalType.validationType;
        self.uiConfig.lockLimitEditUserToChangeInventoryStatusOnly = self.lookUpUIElementById.limitEditUserToChangeInventoryStatusOnly.isLocked ? "T" : "F";
        self.uiConfig.validateLimitEditUserToChangeInventoryStatusOnly = self.lookUpUIElementById.limitEditUserToChangeInventoryStatusOnly.validationType;
        self.uiConfig.lockTimeControlledItem = self.lookUpUIElementById.timeControlledItem.isLocked ? "T" : "F";
        self.uiConfig.validateTimeControlledItem = self.lookUpUIElementById.timeControlledItem.validationType;
        self.uiConfig.lockLifeCycleDuration = self.lookUpUIElementById.lifeCycleDuration.isLocked ? "T" : "F";
        self.uiConfig.validateLifeCycleDuration = self.lookUpUIElementById.lifeCycleDuration.validationType;
        self.uiConfig.lockShelfLife = self.lookUpUIElementById.shelfLife.isLocked ? "T" : "F";
        self.uiConfig.validateShelfLife = self.lookUpUIElementById.shelfLife.validationType;
        self.uiConfig.lockShelfLifeWarningDays = self.lookUpUIElementById.shelfLifeWarningDays.isLocked ? "T" : "F";
        self.uiConfig.validateShelfLifeWarningDays = self.lookUpUIElementById.shelfLifeWarningDays.validationType;
        self.uiConfig.lockShelfLifeDaysWip = self.lookUpUIElementById.shelfLifeDaysWip.isLocked ? "T" : "F";
        self.uiConfig.validateShelfLifeDaysWip = self.lookUpUIElementById.shelfLifeDaysWip.validationType;
        self.uiConfig.lockLifeLimitDays = self.lookUpUIElementById.lifeLimitDays.isLocked ? "T" : "F";
        self.uiConfig.validateLifeLimitDays = self.lookUpUIElementById.lifeLimitDays.validationType;
        self.uiConfig.lockRequireManufactureDate = self.lookUpUIElementById.requireManufactureDate.isLocked ? "T" : "F";
        self.uiConfig.validateRequireManufactureDate = self.lookUpUIElementById.requireManufactureDate.validationType;
        self.uiConfig.lockWarnDaysPastManufacture = self.lookUpUIElementById.warnDaysPastManufacture.isLocked ? "T" : "F";
        self.uiConfig.validateWarnDaysPastManufacture = self.lookUpUIElementById.warnDaysPastManufacture.validationType;
        self.uiConfig.lockTemperatureControlledItem = self.lookUpUIElementById.temperatureControlledItem.isLocked ? "T" : "F";
        self.uiConfig.validateTemperatureControlledItem = self.lookUpUIElementById.temperatureControlledItem.validationType;
        self.uiConfig.lockRoomLifeMinutes = self.lookUpUIElementById.roomLifeMinutes.isLocked ? "T" : "F";
        self.uiConfig.validateRoomLifeMinutes = self.lookUpUIElementById.roomLifeMinutes.validationType;
        self.uiConfig.lockRoomLifeWarningMinutes = self.lookUpUIElementById.roomLifeWarningMinutes.isLocked ? "T" : "F";
        self.uiConfig.validateRoomLifeWarningMinutes = self.lookUpUIElementById.roomLifeWarningMinutes.validationType;
        self.uiConfig.lockCoolerLifeMinutes = self.lookUpUIElementById.coolerLifeMinutes.isLocked ? "T" : "F";
        self.uiConfig.validateCoolerLifeMinutes = self.lookUpUIElementById.coolerLifeMinutes.validationType;
        self.uiConfig.lockMinimumWarmupMinutes = self.lookUpUIElementById.minimumWarmupMinutes.isLocked ? "T" : "F";
        self.uiConfig.validateMinimumWarmupMinutes = self.lookUpUIElementById.minimumWarmupMinutes.validationType;
        self.uiConfig.lockRequalificationLimit = self.lookUpUIElementById.requalificationLimit.isLocked ? "T" : "F";
        self.uiConfig.validateRequalificationLimit = self.lookUpUIElementById.requalificationLimit.validationType;
        self.uiConfig.lockSuppressMatAllocToHost = self.lookUpUIElementById.suppressMatAllocToHost.isLocked ? "T" : "F";
        self.uiConfig.validateSuppressMatAllocToHost = self.lookUpUIElementById.suppressMatAllocToHost.validationType;
        self.uiConfig.lockCureType = self.lookUpUIElementById.cureType.isLocked ? "T" : "F";
        self.uiConfig.validateCureType = self.lookUpUIElementById.cureType.validationType;
        self.uiConfig.lockTraceBySerialNumber = self.lookUpUIElementById.traceBySerialNumber.isLocked ? "T" : "F";
        self.uiConfig.validateTraceBySerialNumber = self.lookUpUIElementById.traceBySerialNumber.validationType;
        self.uiConfig.lockTraceByHeatCode = self.lookUpUIElementById.traceByHeatCode.isLocked ? "T" : "F";
        self.uiConfig.validateTraceByHeatCode = self.lookUpUIElementById.traceByHeatCode.validationType;
        self.uiConfig.lockTraceByLotCode = self.lookUpUIElementById.traceByLotCode.isLocked ? "T" : "F";
        self.uiConfig.validateTraceByLotCode = self.lookUpUIElementById.traceByLotCode.validationType;
        self.uiConfig.lockTraceByTraceCode = self.lookUpUIElementById.traceByTraceCode.isLocked ? "T" : "F";
        self.uiConfig.validateTraceByTraceCode = self.lookUpUIElementById.traceByTraceCode.validationType;
        self.uiConfig.lockTraceByDateCode = self.lookUpUIElementById.traceByDateCode.isLocked ? "T" : "F";
        self.uiConfig.validateTraceByDateCode = self.lookUpUIElementById.traceByDateCode.validationType;
        self.uiConfig.lockTraceByWorkOrder = self.lookUpUIElementById.traceByWorkOrder.isLocked ? "T" : "F";
        self.uiConfig.validateTraceByWorkOrder = self.lookUpUIElementById.traceByWorkOrder.validationType;
        self.uiConfig.lockTraceByReceiverNumber = self.lookUpUIElementById.traceByReceiverNumber.isLocked ? "T" : "F";
        self.uiConfig.validateTraceByReceiverNumber = self.lookUpUIElementById.traceByReceiverNumber.validationType;
        self.uiConfig.lockTraceByUid = self.lookUpUIElementById.traceByUid.isLocked ? "T" : "F";
        self.uiConfig.validateTraceByUid = self.lookUpUIElementById.traceByUid.validationType;
        self.uiConfig.lockTraceByShelfLife = self.lookUpUIElementById.traceByShelfLife.isLocked ? "T" : "F";
        self.uiConfig.validateTraceByShelfLife = self.lookUpUIElementById.traceByShelfLife.validationType;
        self.uiConfig.lockTraceByInventoryItemNumber = self.lookUpUIElementById.traceByInventoryItemNumber.isLocked ? "T" : "F";
        self.uiConfig.validateTraceByInventoryItemNumber = self.lookUpUIElementById.traceByInventoryItemNumber.validationType;
        self.uiConfig.lockItemType = self.lookUpUIElementById.itemType.isLocked ? "T" : "F";
        self.uiConfig.validateItemType = self.lookUpUIElementById.itemType.validationType;
        self.uiConfig.lockAppliesToFracas = self.lookUpUIElementById.appliesToFracas.isLocked ? "T" : "F";
        self.uiConfig.validateAppliesToFracas = self.lookUpUIElementById.appliesToFracas.validationType;
        self.uiConfig.lockConfigurationRequired = self.lookUpUIElementById.configurationRequired.isLocked ? "T" : "F";
        self.uiConfig.validateConfigurationRequired = self.lookUpUIElementById.configurationRequired.validationType;
        self.uiConfig.lockLineReplaceableUnit = self.lookUpUIElementById.lineReplaceableUnit.isLocked ? "T" : "F";
        self.uiConfig.validateLineReplaceableUnit = self.lookUpUIElementById.lineReplaceableUnit.validationType;
        self.uiConfig.lockHazmatControlled = self.lookUpUIElementById.hazmatControlled.isLocked ? "T" : "F";
        self.uiConfig.validateHazmatControlled = self.lookUpUIElementById.hazmatControlled.validationType;
        self.uiConfig.lockMsdsNumber = self.lookUpUIElementById.msdsNumber.isLocked ? "T" : "F";
        self.uiConfig.validateMsdsNumber = self.lookUpUIElementById.msdsNumber.validationType;
        self.uiConfig.lockCotsItem = self.lookUpUIElementById.cotsItem.isLocked ? "T" : "F";
        self.uiConfig.validateCotsItem = self.lookUpUIElementById.cotsItem.validationType;
        self.uiConfig.lockCustomerReportable = self.lookUpUIElementById.customerReportable.isLocked ? "T" : "F";
        self.uiConfig.validateCustomerReportable = self.lookUpUIElementById.customerReportable.validationType;
        self.uiConfig.lockSoftwareRequired = self.lookUpUIElementById.softwareRequired.isLocked ? "T" : "F";
        self.uiConfig.validateSoftwareRequired = self.lookUpUIElementById.softwareRequired.validationType;
        self.uiConfig.lockSoftwareType = self.lookUpUIElementById.softwareType.isLocked ? "T" : "F";
        self.uiConfig.validateSoftwareType = self.lookUpUIElementById.softwareType.validationType;

        self.uiConfig.validateDurationOnlyLabel = self.lookUpUIElementById.durationOnlyLabel.validationType;
        self.uiConfig.validateTraceByLabel = self.lookUpUIElementById.traceByLabel.validationType;

        self.scope.$emit('ITEM_MASTER_UI_CONFIG_EDITED');
        // self.itemmasterdomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.adminDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the uiConfig in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.adminDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateUiConfig);
    }

    assignViewDataSources(generalView, revisionView, durationView, traceView, extraView, adminDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(revisionView);
        this.assignUILayoutDataSources(durationView);
        this.assignUILayoutDataSources(traceView);
        this.assignUILayoutDataSources(extraView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    defaultUiFields() {
        this.adminDrawerView = [
        ];
        this.generalView = [ {
            "id":                      "partNumber",
            "elementType":             "input",
            "displayLabelID":          "PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partNumber",
            "ngChangeEventName":       "dataChanged",
            "blurEventName":           "validatePnWhenCreation",
            "maxlength":               50,
            "helpName":                "Part_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partRevision",
            "elementType":             "input",
            "displayLabelID":          "PART_REVISION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partRevision",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               10,
            "helpName":                "Part_Revision",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partIsOnHold",
            "elementType":             "checkbox",
            "displayLabelID":          "ON_HOLD",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partIsOnHold",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "On_Hold_chkbx",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partBuyer",
            "elementType":             "input",
            "displayLabelID":          "BUYER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partBuyer",
            "ngChangeEventName":       "dataChanged",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownPartBuyer",
            "maxlength":               12,
            "helpName":                "Buyer",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partPlanner",
            "elementType":             "input",
            "displayLabelID":          "PLANNER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partPlanner",
            "ngChangeEventName":       "dataChanged",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownPartPlanner",
            "maxlength":               12,
            "helpName":                "Planner",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partDesc",
            "elementType":             "textareaForTextSummary",
            "displayLabelID":          "DESCRIPTION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partDesc",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               240,
            "helpName":                "Description",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "prodGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "prodGroup",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openProdGroupFindForm",
            "maxlength":               16,
            "helpName":                "Product_Group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "productSubgroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_SUB_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "productSubgroup",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openProductSubGroupFindForm",
            "maxlength":               16,
            "helpName":                "Product_Sub_Group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "drawingNumber",
            "elementType":             "input",
            "displayLabelID":          "DRAWING_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "drawingNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               30,
            "helpName":                "Drawing_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "mslLevel",
            "elementType":             "dropdown",
            "displayLabelID":          "MOISTURE_SENSITIVITY_LEVEL",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "mslLevel",
            "ngChangeEventName":       "dataChanged",
            "dropdownselection":       this.mslLevelArray,
            "helpName":                "Moisture_Sensitivity_Lvl",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partCriticalityCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_CRITICALITY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partCriticalityCode",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openPartCriticalityForm",
            "maxlength":               15,
            "helpName":                "Part_Criticality",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "unitOfMeasure",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "UNIT_OF_MEASURE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "unitOfMeasure",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               4,
            "helpName":                "Unit_of_Measure",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "commRefNum",
            "elementType":             "searchableinput",
            "displayLabelID":          "COMMODITY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "commRefNum",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openCommodityCodeFindForm",
            "maxlength":               81,
            "helpName":                "Commodity_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "recevingOpportunityCount",
            "elementType":             "number",
            "displayLabelID":          "RECEIVING_OPPORUNITY_COUNT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "recevingOpportunityCount",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Receiving_Opportunity_Count",
            "numMinValue":             0,
            "numMaxValue":             9999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partStdCost",
            "elementType":             "number",
            "displayLabelID":          "PART_STANDARD_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partStdCost",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Part_Standard_Cost",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "modelNumber",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "END_USE_PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "modelNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               50,
            "helpName":                "End_Use_Part_Model_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "classCode",
            "elementType":             "input",
            "displayLabelID":          "ITEM_CLASS_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "classCode",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               6,
            "helpName":                "Item_Class_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "invCode",
            "elementType":             "input",
            "displayLabelID":          "INVENTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "invCode",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               6,
            "helpName":                "Inventory_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partGroup",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openPartGroupForm",
            "maxlength":               20,
            "helpName":                "Part_Group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "factoryCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "FACTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "factoryCode",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openFactoryForm",
            "maxlength":               10,
            "helpName":                "Factory_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "routeCodeSn",
            "elementType":             "searchableinput",
            "displayLabelID":          "ROUTE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "routeCodeSn",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openRouteFindForm",
            "maxlength":               32,
            "helpName":                "Route_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "routeNumber",
            "elementType":             "number",
            "displayLabelID":          "ROUTING_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "routeNumber",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Routing_Number",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "nationalStockNumber",
            "elementType":             "input",
            "displayLabelID":          "NATIONAL_STOCK_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "nationalStockNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               15,
            "helpName":                "N_Stock_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "manufacturingPlanRequired",
            "elementType":             "checkbox",
            "displayLabelID":          "MANUFACTURING_PLAN_REQUIRED_FIELD",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "domain.headerData",
            "bindValue":               "manufacturingPlanRequired",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "planningApprovalType",
            "elementType":             "dropdown",
            "displayLabelID":          "PLANNING_APPROVAL_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "domain.headerData",
            "bindValue":               "planningApprovalType",
            "ngChangeEventName":       "dataChanged",
            "dropdownselection":       this.domain.headerData.planningApprovalTypeList,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.durationView = [ {
            "id":                      "durationOnlyLabel",
            "elementType":             "label",
            "displayLabelID":          "DURATION_ONLY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "limitEditUserToChangeInventoryStatusOnly",
            "elementType":             "checkbox",
            "displayLabelID":          "LIMIT_EDIT_USER_TO_CHANGE_INVENTORY_STATUS_ONLY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "limitEditUserToChangeInventoryStatusOnly",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "timeControlledItem",
            "elementType":             "checkbox",
            "displayLabelID":          "TIME_CONTROLLED_ITEM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "timeControlledItem",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "lifeCycleDuration",
            "elementType":             "number",
            "displayLabelID":          "LIFE_CYCLE_DURATION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "lifeCycleDuration",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Life_Cycle_Duration",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "shelfLife",
            "elementType":             "number",
            "displayLabelID":          "SHELF_LIFE_DAYS",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "shelfLife",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Shelf_Life_Days",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "shelfLifeWarningDays",
            "elementType":             "number",
            "displayLabelID":          "SHELF_LIFE_WARNING_DAYS",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "shelfLifeWarningDays",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "shelfLifeDaysWip",
            "elementType":             "number",
            "displayLabelID":          "SHELF_LIFE_DAYS_WIP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "shelfLifeDaysWip",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "lifeLimitDays",
            "elementType":             "number",
            "displayLabelID":          "LIFE_LIMIT_DAYS_NOTE_NO_LIMIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "lifeLimitDays",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "requireManufactureDate",
            "elementType":             "checkbox",
            "displayLabelID":          "REQUIRE_MANUFACTURE_DATE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "requireManufactureDate",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "warnDaysPastManufacture",
            "elementType":             "number",
            "displayLabelID":          "DAYS_PAST_MANUFACTURE_TO_WARN",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "warnDaysPastManufacture",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "temperatureControlledItem",
            "elementType":             "number",
            "displayLabelID":          "TEMPERATURE_CONTROLLED_ITEM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "temperatureControlledItem",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "roomLifeMinutes",
            "elementType":             "number",
            "displayLabelID":          "ROOM_LIFE_MINUTES",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "roomLifeMinutes",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "roomLifeWarningMinutes",
            "elementType":             "number",
            "displayLabelID":          "ROOM_LIFE_WARNING_MINUTES",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "roomLifeWarningMinutes",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "coolerLifeMinutes",
            "elementType":             "number",
            "displayLabelID":          "COOLER_LIFE_MINUTES",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "coolerLifeMinutes",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "minimumWarmupMinutes",
            "elementType":             "number",
            "displayLabelID":          "MINIMUM_WARMUP_MINUTES",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "minimumWarmupMinutes",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "requalificationLimit",
            "elementType":             "number",
            "displayLabelID":          "REQUALIFICATION_LIMIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "requalificationLimit",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "suppressMatAllocToHost",
            "elementType":             "checkbox",
            "displayLabelID":          "SUPPRESS_MATERIAL_ALLOCATION_TO_HOST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "suppressMatAllocToHost",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "cureType",
            "elementType":             "radiogroup",
            "displayLabelID":          "CURE_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "cureType",
            "ngChangeEventName":       "dataChanged",
            "radioGroupOptions":       this.cureTypeArray,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.revisionView = [ {
            "id":                      "whoModified",
            "elementType":             "input",
            "displayLabelID":          "REVISED_BY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "whoModified",
            "maxlength":               8,
            "helpName":                "Revised_By_or_Reviewed_By",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "dateModified",
            "elementType":             "input",
            "displayLabelID":          "DATE_REVISED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "dateModified",
            "helpName":                "Date_Revised_or_Date_Reviewed",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "businessUnit",
            "elementType":             "input",
            "displayLabelID":          "BUSINESS_UNIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "businessUnit",
            "maxlength":               3,
            "helpName":                "Business_Unit",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.traceView = [ {
            "id":                      "traceByLabel",
            "elementType":             "label",
            "displayLabelID":          "TRACE_BY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceBySerialNumber",
            "elementType":             "checkbox",
            "displayLabelID":          "SERIAL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceBySerialNumber",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByHeatCode",
            "elementType":             "checkbox",
            "displayLabelID":          "HEAT_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByHeatCode",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByLotCode",
            "elementType":             "checkbox",
            "displayLabelID":          "LOT_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByLotCode",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByTraceCode",
            "elementType":             "checkbox",
            "displayLabelID":          "TRACE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByTraceCode",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByDateCode",
            "elementType":             "checkbox",
            "displayLabelID":          "DATE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByDateCode",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByWorkOrder",
            "elementType":             "checkbox",
            "displayLabelID":          "WORK_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByWorkOrder",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByReceiverNumber",
            "elementType":             "checkbox",
            "displayLabelID":          "RECEIVER_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByReceiverNumber",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByUid",
            "elementType":             "checkbox",
            "displayLabelID":          "UID",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByUid",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByShelfLife",
            "elementType":             "checkbox",
            "displayLabelID":          "SHELF_LIFE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByShelfLife",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Shelf_Life_Time_Sensitive",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByInventoryItemNumber",
            "elementType":             "checkbox",
            "displayLabelID":          "INVENTORY_ITEM_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByInventoryItemNumber",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.extraView = [ {
            "id":                      "itemType",
            "elementType":             "radiogroup",
            "displayLabelID":          "ITEM_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "itemType",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Item_Type_GB",
            "radioGroupOptions":       this.itemTypeArray,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "appliesToFracas",
            "elementType":             "checkbox",
            "displayLabelID":          "APPLIES_TO_FRACAS",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "appliesToFracas",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Applies_to_FRACAS",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "configurationRequired",
            "elementType":             "checkbox",
            "displayLabelID":          "CONFIGURATION_RECORD_REQUIRED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "configurationRequired",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Configuration_Record",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "lineReplaceableUnit",
            "elementType":             "checkbox",
            "displayLabelID":          "LINE_REPLACEABLE_UNIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "lineReplaceableUnit",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Line_Replaceable_Unit",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "hazmatControlled",
            "elementType":             "checkbox",
            "displayLabelID":          "HAZMAT_CONTROLLED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "hazmatControlled",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Hazmat_Controlled",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "msdsNumber",
            "elementType":             "input",
            "displayLabelID":          "MSDS_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "msdsNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               10,
            "helpName":                "MSDS_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "cotsItem",
            "elementType":             "checkbox",
            "displayLabelID":          "COTS_ITEM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "cotsItem",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "COTS_Item",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "customerReportable",
            "elementType":             "checkbox",
            "displayLabelID":          "CUSTOMER_REPORTABLE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "customerReportable",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Customer_Reportable",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "softwareRequired",
            "elementType":             "checkbox",
            "displayLabelID":          "SOFTWARE_REQUIRED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "softwareRequired",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Software_Required",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "softwareType",
            "elementType":             "radiogroup",
            "displayLabelID":          "SOFTWARE_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "softwareType",
            "radioGroupOptions":       this.itemTypeArray,
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Software_Type",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        // this.setDefaultWidths();
    }

    // setDefaultWidths () {
    //     for (let element of this.revisionView) {
    //         if (!element.width) {
    //             element.width = 'col-md-4';
    //         }
    //     }
    //     let views = [ this.generalView, this.durationView, this.traceView, this.extraView, this.adminDrawerView ];
    //     for (let view of views) {
    //         for (let element of view) {
    //             if (!element.width) {
    //                 element.width = "col-md-12";
    //             }
    //         }
    //     }
    // }

    // We are here right now

    setSerialNumberUniquess() {
        if (this.itemmasterdomain.snSetupObj) {
            let snSetupObj = this.itemmasterdomain.snSetupObj;
            if (snSetupObj.snUniqueOrSnPn == "P") {
                this.itemMasterRecord.serialNumberUniqueness = "P";
            } else if (snSetupObj.snUniqueOrSnPn == "S") {
                this.itemMasterRecord.serialNumberUniqueness = "S";
            }
        }
    }

    openProdGroupFindForm() {
        angular.element('#productGroupQuery').modal('show');
        openProductGroupFindForm(this);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].productGroup) {
            this.itemMasterRecord.prodGroup = selectedRow[0].productGroup;
            this.dataChanged();
        }
    }

    productGroupFindFormClickCancel() {
        angular.element('#productGroupQuery').modal('hide');
    }

    openProductSubGroupFindForm() {
        angular.element("#productSubGroupQuery").modal('show');
        openProductSubGroupFindForm(this);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].productSubgroup) {
            this.itemMasterRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.dataChanged();
        }
    }

    openRouteFindForm() {
        angular.element('#routeCodeQuery').modal('show');
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(selectedRow) {
        angular.element('#routeCodeQuery').modal('hide');
        if (selectedRow) {
            this.itemMasterRecord.routeCodeSn = selectedRow.routeCode;
            this.itemMasterRecord.routeNumber = selectedRow.routeNumber;
            this.dataChanged();
        }
    }

    openPartGroupForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
    }

    partGroupFindFormGridClickOK(selectedRow) {
        angular.element('#partGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].partGroup) {
            this.itemMasterRecord.partGroup = selectedRow[0].partGroup;
            this.dataChanged();
        }
    }

    openFactoryForm() {
        angular.element('#factoryQuery').modal('show');
        openFactoryFindForm(this);
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element('#factoryQuery').modal('hide');
        if (selectedRow && selectedRow[0].factoryCode) {
            this.itemMasterRecord.factoryCode = selectedRow[0].factoryCode;
            this.dataChanged();
        }
    }

    factoryFindFormClickCancel() {
        angular.element('#factoryQuery').modal('hide');
    }

    openCommodityCodeFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
    }

    commodityFindFormGridClickOK(selectedRow) {
        angular.element('#commodityQuery').modal('hide');
        if (selectedRow && selectedRow[0].commRefNum) {
            this.itemMasterRecord.commRefNum = selectedRow[0].commRefNum;
            this.dataChanged();
        }
    }

    openPartCriticalityForm() {
        openPartCriticalityFindForm(this);
    }

    partCriticalityFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.partCriticalityCode) {
            this.itemMasterRecord.partCriticalityCode = selectedRow.partCriticalityCode;
            this.dataChanged();
        }
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.itemMasterRecord.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    getSnSetUp() {
        if (!this.itemmasterdomain.snSetupObj) {
            this.itemMasterPartNumberService.getSnSetup().then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#warningMess").modal('show');
                } else {
                    this.itemmasterdomain.snSetupObj = data.snSetup;
                }
            });
        }
    }

    validatePnWhenCreation() {
        if (this.itemMasterRecord.partNumber && this.itemMasterRecord.gitemMasterPk == 0) {
            let params = {
                "businessUnit": this.itemMasterRecord.businessUnit,
                "partNumber":   this.itemMasterRecord.partNumber
            };
            this.itemMasterPartNumberService.validatePartNum(params).then(data => {
                if (data.isValidPartNumber) {
                    this.warningMessage = this.vari[0].DUPLICATE_PART_NUMBER_EXIST;
                    angular.element('#warningMess').modal('show');
                    this.clickOk = function () {
                        setTimeout(function () {
                            $("#partNumber").focus();
                        }, 300);
                    };
                }
            });
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.isDataModified || this.itemmasterdomain.modifiedItemMasterRecord || (this.isFromUIConfig && this.itemmasteruiconfigdomain.uiConfigEdited)) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.vari[0].SAVE_DATA_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (!this.isFromUIConfig) {
                    this.updateDomainItemMasterObjectOnTabChange();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    warnClickOK() {
        switch (this.okExecute) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    manufacturingPlanRequiredChanged() {
        if (this.domain.headerData.manufacturingPlanRequired == "F") {
            this.domain.headerData.planningApprovalType = null;
        }
        this.dataChanged();
    }

    drilldownPartBuyer() {
        this.showInfoDrilldownFrom(this.itemMasterRecord.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPartPlanner() {
        this.showInfoDrilldownFrom(this.itemMasterRecord.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }
}

export default ItemMasterPartNumber;
