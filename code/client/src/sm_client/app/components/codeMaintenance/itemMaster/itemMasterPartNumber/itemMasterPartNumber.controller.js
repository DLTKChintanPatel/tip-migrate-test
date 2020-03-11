// LINT_TAG 332DFC1A09835148AB57E48E3402D11F2A98BB3622F02D7089BB595C2F998FC7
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
    constructor(itemMasterPartNumberService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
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

        var self = this;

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

        this.mslLevelArray = [ '', '1', '2', '3', '3a', '4', '5', '5a', '6' ];

        this.itemmasterdomain.createNewDisable = false;
        this.itemmasterdomain.deleteDisable = false;

        this.isDataModified = false;
        this.loadDataOnScreen();
        this.getSnSetUp();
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
        }
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    manageScreenAccess() {
        this.isScreenReadOnly = false;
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
        this.handleBUSynchronizationParam();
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
                if (this.isDataModified || this.itemmasterdomain.modifiedItemMasterRecord) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#warningMess').modal('show');
                } else {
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
        if (this.domain.headerData.manufacturingPlanRequired == "no") {
            this.domain.headerData.planningApprovalType = null;
        }
        this.dataChanged();
    }
}

export default ItemMasterPartNumber;
