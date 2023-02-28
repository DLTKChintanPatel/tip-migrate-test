// LINT_TAG 424637B618E85C338DF85653590A0A171ADDDB8FBA1135F3FD3A372CC121FF6A
'use strict';
import $log from 'hlog';
import InventoryMasterController from './../inventoryMaster.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    initGridStateStoring,
    getToolBarConfig,
    gridDoubleClick,
    gridGetSelectedRowsDataAll
} from './../../../grid/grid.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openPoNumberFindForm } from "../../../common/poNumberFindForm/poNumberFindForm.controller";
import { showInfoDrilldown } from "../../../common/infoDrilldownForm/infoDrilldownForm.controller";
import { openReceiverFindForm } from "../../../common/receiverFindForm/receiverFindForm.controller";
import { openWorkOrderFindForm } from "../../../common/workOrderFindForm/workOrderFindForm.controller";
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import moment from 'moment';
import lodash from 'lodash';

class inventoryController extends InventoryMasterController {
    constructor(inventoryService, dataService, $state, inventoryMasterDomain, $stateParams, $q, $scope, $compile, $timeout, inventoryMasterService, messageDialogBoxService) {
        super('inventory', dataService, $state, $q, $scope, inventoryMasterDomain, inventoryMasterService, $stateParams, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.inventoryService = inventoryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.inventoryMasterService = inventoryMasterService;
        this.domain = inventoryMasterDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.memoEdited = false;
        this.memoText = '';
        this.findFormLoaded = {};
        this.poNumChanged = false;
        this.receiverNumberList = null;
        this.gtLocationList = [];

        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.storageLocMRUValues = this.dataService.getMRUList("storageLocMRU");
        const self = this;

        if (this.domain.newRecord && !this.domain.copyRecordWIP) {
            self.record = {};
            self.record.containerOpened = 'F';
            self.memoText = '';
            self.memoEdited = false;
            self.domain.partNumberOnly = false;
            self.record.poReleaseNum = "";
            self.record.receivedBy = this.userData.loginId;
            self.record.inventoryStatus = this.domain.defaultForNewStatus;
            self.record.requalificationPerformed = 0;
            self.record.revision = 1;
            self.record.revisedBy = this.userData.loginId;
            self.record.dateRevised = null;
            // mslLevel default value is 1(From Database)
            self.record.mslLevel = '1';
            self.record.dateOfInventory = new Date();
            self.record.dateOfInventory.setSeconds(0, 0);
            self.record.stockRoomLocation = lodash.get(self, "domain.imSetup.stockRoomLocation", null);
            self.gtLocationList = angular.copy(self.domain.gtLocationList);
            this.initContainerQtyFromModal = 1;
            this.prevInitialContainerQty = 0;
            angular.element('#initContainerQtyModal').modal('show');
        } else if (self.domain.newRecord && self.domain.copyRecordWIP) {
            self.generateCopyRecord();
        } else {
            self.record = angular.copy(this.domain.currentSelectedIM);
            self.findStorageLocationOnBlur();
            self.formatForUi(self.record);
            self.getMemoText();

            self.updateQRImage(this.domain.currentSelectedIM);
            self.domain.partNumberOnly = self.isPartNumberOnly(self);
        }

        $scope.$on('INVENTORY_MASTER_RECORD_CHANGED', (event) => {
            if (this.domain.recordEdited && this.domain.newRecord && !this.domain.copyRecordWIP) {
                this.initContainerQtyFromModal = 1;
                this.prevInitialContainerQty = 0;
                angular.element('#initContainerQtyModal').modal('show');
            } else {
                this.handleInventoryRecordChange(event);
                this.findStorageLocationOnBlur();
            }
        });

        $scope.$on('$stateChangeStart', function (event) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                let warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        $scope.$on('SAVE_CHANGES', (event) => {
            self.saveData();
        });

        $scope.$on('COMMENT_UPDATED', function(event) {
            self.memoText = self.domain.changeStatusComment;
        });
        this.loadGtLocationList();
        this.setAttachmentConfig();
        this.existingInvRecGridContainer = "existingInvRecGridContainer";
        this.loadSideData();
    }

    isPartNumberOnly(self) {
        if (!self.record.workOrder && !self.record.receiverNumber && !self.record.poNumber && self.record.partNumber) {
            return true;
        }
        return false;
    }

    loadSideData() {
        this.getPartNumberInfo();
        if (this.record) {
            this.getSupplierName(this.record.supplier);
        }
    }

    handleInventoryRecordChange(event) {
        this.poNumChanged = false;
        if (this.domain.newRecord && !this.domain.copyRecordWIP) {
            this.domain.partNumberOnly = false;
            this.record = {};
            this.record.containerOpened = 'F';
            this.memoText = '';
            this.memoEdited = false;
            this.record.poReleaseNum = "";
            this.record.receivedBy = this.userData.loginId;
            this.record.requalificationPerformed = 0;
            this.record.lifeLimitDays = 0;
            this.record.revision = 1;
            this.record.revisedBy = this.userData.loginId;
            this.record.inventoryStatus = this.domain.defaultForNewStatus;
            this.inventoryMasterAttachSettings.attachmentGrp = 0;
            this.record.dateRevised = null;
            this.record.dateOfInventory = new Date();
            this.record.dateOfInventory.setSeconds(0, 0);
            this.record.stockRoomLocation = this.domain.imSetup.stockRoomLocation;
            this.gtLocationList = angular.copy(this.domain.gtLocationList);
            this.record.initialContainerQty = this.initContainerQtyFromModal;
        } else if (this.domain.newRecord && this.domain.copyRecordWIP) {
            this.generateCopyRecord().then(()=>{
                this.record.container = this.domain.copyRecordGenerateList[0].container;
                if (this.domain.numberOfCopies > 1) {
                    this.saveData();
                }
            });
        } else {
            this.record = angular.copy(this.domain.currentSelectedIM);
            this.formatForUi(this.record);
            this.getMemoText();
            if (this.inventoryMasterAttachSettings) {
                this.inventoryMasterAttachSettings.attachmentGrp = this.record.attachmentGrp;
            }
            this.loadSideData();
            this.updateQRImage(this.domain.currentSelectedIM);
            this.domain.partNumberOnly = this.isPartNumberOnly(this);
            this.findStorageLocationOnBlur();
        }
        this.setAttachmentConfig();
    }

    disableField() {
        return !this.domain.newRecord || this.domain.pwAdmin.limitChangeInventoryStatusOnly === 'T' || this.domain.isScreenReadOnly;
    }

    disableFieldAdvanced() {
        return !this.domain.newRecord || this.domain.pwAdmin.limitChangeInventoryStatusOnly === 'T' || this.domain.isScreenReadOnly || this.domain.copyRecordWIP;
    }

    assetNumberRequired() {
        return this.domain.imSetup && (this.domain.imSetup.reqToolNum === 'T' || this.domain.imSetup.toolNumValidate == 'V');
    }

    allowShelfLifeExpirationDate() {
        return this.domain.pwAdmin.allowEntryShelflifeExpdate == 'T';
    }

    allowEditRemainingRoomMins() {
        return this.domain.pwAdmin.allowEntryRemRoomMins == 'T';
    }

    getMemoText() {
        this.memoEdited = false;
        if (this.record.commentMtsn && this.record.commentMtsn > 0) {
            let params = {
                "rStatus":      'A',
                "mtsn":         this.record.commentMtsn,
                "moduleType":   'TCM',
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getMemo(params)
                .then(data => {
                    if (data.data.message) {
                        this.scope.$emit('SET_WARNING_MESS', data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.timeout(()=>{
                            this.memoText = data.data.memoHtml;
                        });
                        this.prevMemoText = data.data.memoHtml;
                    }
                });
        } else {
            this.memoText = '';
        }
    }

    viewInfoDrilldown(value, caption, type) {
        if (!this.isNullOrEmpty(value) && type != null) {
            let params = {
                "drilldownValue": value,
                "businessUnit":   this.record.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    getAdditionalPartData() {
        const self = this;
        self.dataChanged();
        const params = {
            "partNumber":   self.record.partNumber,
            "businessUnit": self.userData.businessUnit,
            "supplier":     self.record.supplier
        };
        this.dataService.getAdditionalPartData(params)
            .then(data => {
                self.record.partBuyer = data.data.partBuyer;
                self.record.partPlanner = data.data.partPlanner;
                self.record.partDesc = data.data.partDesc;
                self.record.supplierName = data.data.supplierName;
                self.record.shelfLife = data.data.shelfLife;
                self.record.msdsNumber = data.data.msdsNumber;
                self.record.roomLifeMinutes = data.data.roomLifeMinutes;
                self.record.lifeLimitDays = data.data.lifeLimitDays;
                self.record.requalificationLimit = data.data.requalificationLimit;
                self.record.shelfLifeWarningDays = data.data.shelfLifeWarningDays;
                // mslLevel default value is 1(From Database)
                self.record.mslLevel = data.data.mslLevel ? data.data.mslLevel : '1';
                self.record.requireManufactureDate = data.data.requireManufactureDate;
                self.record.shelfLifeDaysWip = data.data.shelfLifeDaysWip;
                if (self.record.shelfLifeWarningDays) {
                    self.record.shelfLifeWarningHours = this.calculateShelfLifeWarningHours();
                }
                if (self.record.shelfLife) {
                    self.record.shelfLifeExpirationDate = new Date();
                    self.record.shelfLifeExpirationDate.setDate(self.record.shelfLifeExpirationDate.getDate() + self.record.shelfLife);
                } else {
                    self.record.shelfLifeExpirationDate = "";
                }
                if (self.record.roomLifeMinutes) {
                    self.record.remainingRoomMinutes = self.record.roomLifeMinutes;
                } else {
                    self.record.remainingRoomMinutes = "";
                }
                if (self.record.lifeLimitDays) {
                    self.record.lifeLimitExpDate = new Date();
                    if (self.record.manufactureDate) {
                        self.record.lifeLimitExpDate.setDate(self.record.manufactureDate.getDate() + self.record.lifeLimitDays);
                    } else {
                        self.record.lifeLimitExpDate.setDate(self.record.lifeLimitExpDate.getDate() + self.record.lifeLimitDays);
                    }
                } else {
                    self.record.lifeLimitExpDate = null;
                }

                this.record.roomLifeWarningMinutes = data.data.roomLifeWarningMinutes;
                this.record.coolerLifeMinutes = data.data.coolerLifeMinutes;
                this.record.coolerLifeWarningMinutes = data.data.coolerLifeWarningMinutes;
                this.record.itemMasterUom = data.data.itemMasterUom;
            });

        self.formatForUi(self.record);
    }

    dataChanged() {
        this.domain.recordEdited = true;
    }

    clearWorkOrderFields() {
        if (!this.record.workOrder) {
            this.record.partNumber = "";
            this.record.partDesc = "";
            this.record.partBuyer = "";
            this.record.partPlanner = "";
            this.record.shelfLife = "";
            this.record.shelfLifeDaysWip = "";
            this.record.roomLifeMinutes = "";
            this.record.requalificationLimit = "";
            this.record.mslLevel = "";
            this.record.itemMasterUom = "";

            this.record.customerId = "";
            this.record.contract = "";
            this.record.project = "";
            this.record.priorityRating = "";
        }
    }

    clearReveiverFields() {
        if (!this.record.receiverNumber) {
            this.record.partNumber = "";
            this.record.partDesc = "";
            this.record.partBuyer = "";
            this.record.partPlanner = "";
            this.record.shelfLife = "";
            this.record.shelfLifeDaysWip = "";
            this.record.roomLifeMinutes = "";
            this.record.requalificationLimit = "";
            this.record.mslLevel = "";
            this.record.purchasingUom = "";

            this.record.poNumber = "";
            this.record.poReleaseNum = "";
            this.record.poLine = "";
            this.record.customerId = "";
            this.record.contract = "";
            this.record.project = "";
            this.record.priorityRating = "";
            this.record.supplier = "";
            this.record.supplierName = "";
            this.record.siteCode = "";
        }
    }

    clearPoNumberFields() {
        if (!this.record.poNumber) {
            this.record.partNumber = "";
            this.record.partDesc = "";
            this.record.partBuyer = "";
            this.record.partPlanner = "";
            this.record.shelfLife = "";
            this.record.shelfLifeDaysWip = "";
            this.record.roomLifeMinutes = "";
            this.record.requalificationLimit = "";
            this.record.mslLevel = "";
            this.record.itemMasterUom = "";

            this.record.poReleaseNum = "";
            this.record.poLine = "";
            this.record.customerId = "";
            this.record.contract = "";
            this.record.project = "";
            this.record.priorityRating = "";
            this.record.supplier = "";
            this.record.supplierName = "";
            this.record.siteCode = "";
        }
    }

    clearPartNumberFields() {
        if (!this.record.partNumber) {
            this.record.partNumber = "";
            this.record.partDesc = "";
            this.record.partPlanner = "";
            this.record.partBuyer = "";
            this.record.shelfLife = "";
            this.record.shelfLifeDaysWip = "";
            this.record.roomLifeMinutes = "";
            this.record.requalificationLimit = "";
            this.record.mslLevel = "";
            this.record.itemMasterUom = "";

            this.record.poReleaseNum = "";
            this.record.poLine = "";
            this.record.customerId = "";
            this.record.contract = "";
            this.record.project = "";
            this.record.priorityRating = "";
            this.record.supplier = "";
            this.record.supplierName = "";
            this.record.siteCode = "";
        }
    }

    setAttachmentConfig() {
        this.inventoryMasterAttachSettings = {
            'isViewOnly':          this.disableEditRecord(),
            'moduleType':          'TCM',
            'canInsertAttachment': true,
            'maxAttachmentSize':   1,
            'allowProprietary':    false,
            'canShowProprietary':  true,
            'businessUnit':        '',
            'attachmentGrp':       0,
            'viewingDoc':          false
        };
        this.inventoryMasterAttachSettings.attachmentGrp = this.record.attachmentGrp;
        this.setupAttachBars(this.inventoryMasterAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.inventoryMasterAttachSettings ];
    }

    disableEditRecord() {
        return (this.domain.pwAdmin.limitChangeInventoryStatusOnly == 'T' || this.domain.isScreenReadOnly || !this.domain.currentSelectedIM || (!this.domain.currentSelectedIM.inventoryItemNumber && !this.domain.newRecord));
    }

    disableFldBasedOnCondition() {
        return (this.domain.pwAdmin.limitChangeInventoryStatusOnly == 'T' || this.domain.isScreenReadOnly || !this.domain.currentSelectedIM || this.domain.copyRecordWIP  || (!this.domain.currentSelectedIM.inventoryItemNumber && !this.domain.newRecord));
    }

    disableFldBasedOnConditionForReceiver() {
        return (this.domain.pwAdmin.limitChangeInventoryStatusOnly == 'T' || this.domain.isScreenReadOnly || !this.domain.currentSelectedIM || this.record.tcmInventoryPk > 0 || this.domain.copyRecordWIP  || (!this.domain.currentSelectedIM.inventoryItemNumber && !this.domain.newRecord));
    }

    saveInventoryMasterAttachments(attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    memoEdit() {
        this.memoEdited = true;
        this.dataChanged();
    }

    saveData(validationSuppress, acceptedWarn) {
        const self = this;

        let initConainerQtyValidation = this.validateInitContainerQty(this.record.initialContainerQty);

        if (initConainerQtyValidation.validation == false) {
            this.messageDialogBoxService.show(initConainerQtyValidation.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.timeout(() => {
                    angular.element("#initContainerQty").focus();
                }, 100);
            });
            return;
        }

        if (this.domain.newRecord && this.record.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        if (this.domain.newRecord && this.record.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        if (this.domain.newRecord && this.record.toolNum) {
            this.dataService.addMRUEntry('storageLocMRU', this.record.toolNum);
        }

        let params = {
            "inventory": {
                ...this.record,
                "inventoryItemNumber": this.domain.newRecord ? this.record.lotCode + '/' + this.record.container : this.record.inventoryItemNumber,
                "rStatus":             this.domain.newRecord ? 'A' : this.record.rStatus,
                "initialContainerQty": this.domain.numberOfCopies > 1
                    ? this.domain.copyRecordGenerateList[0].initialContainerQty
                    : this.record.initialContainerQty,
            },
            "businessUnit":            this.userData.businessUnit,
            "commentUpdated":          this.prevMemoText == this.memoText  && !this.domain.copyRecordWIP ? false : true,
            "commentText":             this.removeHeadAndBodyTagsFromHTML(this.memoText),
            "isNew":                   this.domain.newRecord,
            "validationSuppress":      validationSuppress ? true : false,
            "acceptedWarn":            acceptedWarn ? true : false,
            "numberOfCopies":          this.domain.numberOfCopies,
            "copyInventoryRecordList": this.domain.copyRecordGenerateList
        };

        self.queryCurrentReceiverNumber(receiverData => {
            if (self.domain.newRecord && receiverData && receiverData.inspStatus.toUpperCase() == "C") {
                self.completedReceiverWarning();
            } else {
                self.formateBeforeSaving(params);

                self.validateBeforeSave(self.record).then(validationData => {
                    if (validationData.data === true) {
                        self.validateStockRoomLocation().then(result => {
                            if (result) {
                                self.dataService.saveOrUpdateInventory(params).then(data => {
                                    if (data.data.message === 'DUPLICATE_INVENTORY') {
                                        self.messageDialogBoxService.show("DUPLICATE_INVENTORY_EXISTS", self.enums.MESSAGE_DIALOG_BOX.OK);
                                        self.clearRecordMultipleCopyChanges();
                                        angular.element('#containerInput').focus();
                                    } else if (data.data.message === "THE_ASSOCIATED_RECIVER_IS_CURRENTLY_BEING_EDITED") {
                                        let userInfo = data.data.riLockedBy + (data.data.fname ? ", " + data.data.fname + " " + data.data.lname : "");
                                        let warningMessage = self.vari[0].THE_ASSOCIATED_RECIVER_IS_CURRENTLY_BEING_EDITED.replace("%1%", userInfo);
                                        self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                                                self.clearRecordMultipleCopyChanges();
                                                $('#receiverNumberFld').focus();
                                            }, 300);
                                        });
                                    } else if (data.data.message === "WARN_DAYS_PAST_MANUFACTURE_EXCEEDED") {
                                        self.messageDialogBoxService.show(data.data.message, self.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                            if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                                                self.saveData(true, true);
                                            } else {
                                                self.clearRecordMultipleCopyChanges();
                                                angular.element('#manufactureDate').focus();
                                            }
                                        });
                                    } else if (data.data.message === "RECEIVER_HAS_NO_REMAINING_OPEN_QTY_PLEASE_ENTER_ALLOCATED_LOT") {
                                        self.messageDialogBoxService.show(data.data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                                        self.clearRecordMultipleCopyChanges();
                                    } else if (data.data.messageType == 'ERROR' && data.data.message !== null) {
                                        self.messageDialogBoxService.show(data.data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                                        self.clearRecordMultipleCopyChanges();
                                        angular.element('#containerInput').focus();
                                    } else if (data.data.inventory) {
                                        self.handleLastSavedInventory(self, data.data);
                                        self.domain.partNumberOnly = self.isPartNumberOnly(self);
                                    } else if (data.data.inventoryList && data.data.inventoryList.length > 1) {
                                        self.inventoryList = angular.copy(data.data.inventoryList);
                                        for ( let inventoryItem = 0 ; inventoryItem <  self.inventoryList.length; inventoryItem++) {
                                            self.inventoryList[inventoryItem].siteCode = self.record.siteCode;
                                        }
                                        if (self.domain.addCol.showLine.val) {
                                            self.domain.currentInventoryMasterListGridResults.push(...self.inventoryList);
                                            self.domain.inventoryMasterListGridData.push(...self.inventoryList);
                                        }
                                        data.data.inventory = self.inventoryList.slice(-1)[0];
                                        self.domain.numberOfCopies = 1;
                                        self.handleLastSavedInventory(self, data.data);
                                        self.domain.partNumberOnly = self.isPartNumberOnly(self);
                                    }
                                });
                            }
                        });
                    } else {
                        if (validationData.warningMessage) {
                            self.messageDialogBoxService.show(validationData.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.timeout(() => {
                                    angular.element(validationData.focusElement).focus();
                                }, 100);
                            });
                        } else {
                            this.timeout(() => {
                                angular.element(validationData.focusElement).focus();
                            }, 100);
                        }
                        self.clearRecordMultipleCopyChanges();
                    }
                });
            }
        });
    }

    clearRecordMultipleCopyChanges() {
        if (this.domain.numberOfCopies != 1 && this.domain.copyRecordWIP) {
            this.clearFlags();
            this.domain.numberOfCopies = 1;
            this.handleInventoryRecordChange();
        }
    }

    handleLastSavedInventory(self, data) {
        data.inventory = Object.assign(self.record, data.inventory);
        self.domain.currentSelectedIM = data.inventory;
        let index = self.domain.currentInventoryMasterListGridResults.findIndex(item => item.inventoryItemNumber == self.domain.currentSelectedIM.inventoryItemNumber);
        if (self.domain.addCol.showLine.val) {
            if (index != -1) {
                self.domain.currentInventoryMasterListGridResults[index] = self.domain.currentSelectedIM;
            } else {
                self.domain.currentInventoryMasterListGridResults.push(self.domain.currentSelectedIM);
            }

            index = self.domain.inventoryMasterListGridData.findIndex(item => item.inventoryItemNumber == self.domain.currentSelectedIM.inventoryItemNumber);
            if (index != -1) {
                self.domain.inventoryMasterListGridData[index] = self.domain.currentSelectedIM;
            } else {
                self.domain.inventoryMasterListGridData.push(self.domain.currentSelectedIM);
            }
        }
        self.domain.currentIMIndex = self.domain.currentInventoryMasterListGridResults.findIndex(item => item.inventoryItemNumber == self.domain.currentSelectedIM.inventoryItemNumber);
        self.clearFlags();
        self.domain.allInventoryStatusList.forEach(row => {
            if (row.title == self.domain.currentSelectedIM.inventoryStatus) {
                self.domain.currentSelectedIM.statusType = row.status;
            }
        });
        self.record = angular.copy(self.domain.currentSelectedIM);
        self.formatForUi(self.record);
        self.updateQRImage(self.domain.currentSelectedIM);
        if (data.message) {
            self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    showShelfWarningMessage() {
        const self = this;
        let expirationDate = moment(new Date(this.record.shelfLifeExpirationDate)).add(1, 'day');
        let recordDate = moment().startOf('hours');
        return  self.record.shelfLifeWarningDays && (expirationDate.diff(recordDate, 'days') <= self.record.shelfLifeWarningDays && expirationDate.diff(recordDate, 'hours') >= 0 );
    }

    calculateShelfLifeWarningHours() {
        let expirationDate = moment(new Date(this.record.shelfLifeExpirationDate)).add(1, 'day');
        let recordDate = moment().startOf('hours');

        let diff = expirationDate.diff(recordDate, 'hours');
        return diff;
    }

    formatForUi(record) {
        const self = this;
        if (record.shelfLifeWarningDays) {
            record.shelfLifeWarningHours = this.calculateShelfLifeWarningHours();
        }

        if (typeof record.dateOfInventory === 'string') {
            record.dateOfInventory = new Date(record.dateOfInventory);
        }

        if (typeof record.dateRevised === 'string') {
            record.dateRevised = new Date(record.dateRevised);
        }

        if (typeof record.shelfLifeExpirationDate === 'string') {
            record.shelfLifeExpirationDate = new Date(record.shelfLifeExpirationDate);
        }

        if (typeof record.lifeLimitExpDate === 'string') {
            record.lifeLimitExpDate = new Date(record.lifeLimitExpDate);
        }

        if (typeof record.manufactureDate === 'string') {
            record.manufactureDate = new Date(record.manufactureDate);
        }
        if (typeof record.shelfLifeWipExpirationDate === 'string') {
            record.shelfLifeWipExpirationDate = new Date(record.shelfLifeWipExpirationDate);
        }

        if (typeof record.dateReceiverCompleted === 'string') {
            record.dateReceiverCompleted = new Date(record.dateReceiverCompleted);
        }

        if (typeof record.dateContainerOpened === 'string') {
            record.dateContainerOpened = new Date(record.dateContainerOpened);
        }

        self.domain.currentSelectedIM.shelfLifeExpirationDate = record.shelfLifeExpirationDate;
        self.domain.currentSelectedIM.shelfLifeWipExpirationDate = record.shelfLifeWipExpirationDate;
        self.domain.currentSelectedIM.lifeLimitExpDate = record.lifeLimitExpDate;
    }

    validateStockRoomLocation() {
        if (!this.record || !this.record.toolNum) {
            return new Promise((resolve) => {
                resolve(true);
            });
        }
        let params = {
            "toolNum":           this.record.toolNum,
            "businessUnit":      this.userData.businessUnit,
            'stockRoomLocation': this.record.stockRoomLocation
        };
        return this.dataService.validateStockRoomLocation(params)
            .then(data => {
                if (data.data.message === "PLEASE_ENTER_A_VALID_STOCK_ROOM_LOCATION" || data.data.message === "LOCATION_RELATION_INVALID") {
                    let warningMessage = this.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("(%1%)", this.record.toolNum);
                    return  this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        angular.element('#stockRoomLocation').focus();
                        return false;
                    });
                } else if (data.data.message === "STOCK_ROOM_LOCATION_LOOKUP_WARN") {
                    let warningMessage = this.getVariMessage(data.data.message);
                    return this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return true;
                        } else {
                            angular.element('#stockRoomLocation').focus();
                            return false;
                        }
                    });
                }
                return true;
            });
    }

    validateBeforeSave(inventory) {
        const self = this;
        return new Promise((resolve, reject) => {
            this.dataService.getCurrentDBTime().then(result => result.data).then(timeData => {
                let date = this.frmtDateToDateWithoutTime(timeData.currentDate);
                if (!inventory.lotCode) {
                    resolve({ "warningMessage": "ENTER_VALID_LOT_CODE", "data": false, "focusElement": '#lotCodeInput' });
                } else if (!inventory.container) {
                    resolve({ "warningMessage": "ENTER_VALID_CONTAINER", "data": false, "focusElement": '#containerInput' });
                } else if (!inventory.partNumber) {
                    let warningMessage = this.vari[0].ENTER_VALID_PART_NUMBER;
                    resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#partNumberField' });
                } else if ( (!inventory.workOrder && !inventory.receiverNumber) && (inventory.poLine === null || inventory.poReleaseNum === null)) {
                    resolve({ "warningMessage": "PO_VALIDATION_MESSAGE", "data": false, "focusElement": '#poNumberInput' });
                } else if (!inventory.partNumber) {
                    resolve({ "warningMessage": "ENTER_PART_NUMBER", "data": false, "focusElement": '#partNumberInput' });
                } else if (Number.isNaN(inventory.initialContainerQty)) {
                    if (inventory.initialContainerQty == null) {
                        resolve({ "warningMessage": "ENTER_INITIAL_CONTAINER_QTY", "data": false, "focusElement": '#initContainerQty' });
                    } else {
                        resolve({ "warningMessage": "INVALID_NUMERIC_FORMAT", "data": false, "focusElement": '#initContainerQty' });
                    }
                } else if (inventory.initialContainerQty < 0) {
                    let warngMessage = this.getVariMessage("INVALID_NUMERIC_RANGE_MIN").replace('%1%', "0");
                    resolve({ "warningMessage": warngMessage, "data": false, "focusElement": '#initContainerQty' });
                } else if (!inventory.toolNum) {
                    if (self.assetNumberRequired()) {
                        resolve({ "warningMessage": "TOOL_NUM_REQUIRED", "data": false, "focusElement": '#toolNumInput' });
                    } else {
                        resolve({ "data": true });
                    }
                } else if (inventory.requireManufactureDate == 'T' && !inventory.manufactureDate) {
                    resolve({ "warningMessage": "PLEASE_ENTER_MANUFACTURE_DATE", "data": false, "focusElement": '#manufactureDate' });
                } else if (inventory.manufactureDate && inventory.manufactureDate > date) {
                    resolve({ "warningMessage": "MANUFACTURE_DATE_IN_FUTURE", "data": false, "focusElement": '#manufactureDate' });
                } else if (inventory.shelfLifeExpirationDate && inventory.shelfLifeExpirationDate < date) {
                    return this.messageDialogBoxService.show("SHELF_LIFE_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return this.continueValidateBeforeSave(inventory, resolve, reject);
                        } else {
                            resolve({ "data": false, "focusElement": '#shelfLifeExpirationDate' });
                        }
                    });
                } else if (!inventory.inventoryStatus) {
                    resolve({ "warningMessage": "ENTER_VALID_INVENTORY_STATUS", "data": false, "focusElement": '#inventoryStatusSelect' });
                } else {
                    return this.continueValidateBeforeSave(inventory, resolve, reject);
                }
            });
        });
    }

    continueValidateBeforeSave (inventory, resolve, reject) {
        const self = this;
        if (!inventory.workOrder && !inventory.receiverNumber && !self.domain.partNumberOnly) {
            const poValidationParam = {
                "poLine":     inventory.poLine,
                "releaseNum": inventory.poReleaseNum,
                "poNumber":   inventory.poNumber
            };

            this.dataService.validatePoData(poValidationParam)
                .then(data => {
                    if (data.data.validData === true) {
                        return self.dataService.toolNumLookUp({
                            "toolNum":      inventory.toolNum,
                            "businessUnit": self.userData.businessUnit
                        });
                    } else {
                        let warningMessage = this.vari[0].PO_VALIDATION_MESSAGE;
                        resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#poNumberInput' });
                    }
                })
                .then(data => {
                    if (data.data.valid === false) {
                        if (self.domain.imSetup.toolNumValidate === 'V') {
                            let warningMessage = this.vari[0].ENTER_A_VALID_STORAGE_LOCATION;
                            resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#toolNumInput' });
                        } else if (self.domain.imSetup.toolNumValidate === 'O') {
                            resolve({ "data": true });
                        } else {
                            let warningMessage = this.vari[0].TOOL_NUM_INVALID_DO_YOU_WANT_TO_CONTINUE;
                            return self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        resolve({ "data": true });
                                    } else {
                                        resolve({ "data": false, "focusElement": '#toolNumInput' });
                                    }
                                });
                        }
                    } else {
                        return this.warningOverdueFreezerOrCoolerCalibrations(inventory).then(res => {
                            if (res === true) {
                                resolve({ "data": true });
                            } else {
                                resolve({ "data": false, "focusElement": '#toolNumInput' });
                            }
                        });
                        // resolve({ "data": true });
                    }
                });
        } else {
            this.dataService.toolNumLookUp({
                "toolNum":      inventory.toolNum,
                "businessUnit": this.userData.businessUnit
            }).then(data =>{
                if (data.data.valid === false) {
                    if (self.domain.imSetup.toolNumValidate === 'V') {
                        let warningMessage = this.vari[0].ENTER_A_VALID_STORAGE_LOCATION;
                        resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#toolNumInput' });
                    } else if (self.domain.imSetup.toolNumValidate === 'O') {
                        resolve({ "data": true });
                    } else {
                        let warningMessage = this.vari[0].TOOL_NUM_INVALID_DO_YOU_WANT_TO_CONTINUE;
                        return self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    resolve({ "data": true });
                                } else {
                                    resolve({ "data": false, "focusElement": '#toolNumInput' });
                                }
                            });
                    }
                } else {
                    return this.warningOverdueFreezerOrCoolerCalibrations(inventory).then(res => {
                        if (res === true) {
                            resolve({ "data": true });
                        } else {
                            resolve({ "data": false, "focusElement": '#toolNumInput' });
                        }
                    });
                    // resolve({ "data": true });
                }
            });
            // resolve({ "data": true });
        }
    }

    warningOverdueFreezerOrCoolerCalibrations(inventory) {
        let params = {
            "toolNum":      inventory.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.tcmWarningOverdueFreezerOrCoolerCalibrations(params).then(data => {
            if (data.data.message === "THE_ASSET_NUMBER_ENTERED_IS_OVERDUE_FOR_CALIBRATION_AND_OR_PREVENTIVE_MAINTENANCE") {
                let warningMessage = this.vari[0].THE_ASSET_NUMBER_ENTERED_IS_OVERDUE_FOR_CALIBRATION_AND_OR_PREVENTIVE_MAINTENANCE;
                return this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return true;
                    } else {
                        return false;
                    }
                });
            } else if (data.data.message) {
                return this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        return false;
                    }
                });
            } else if (data.data.valid === true) {
                return true;
            }
        });
    }

    openAssetNumberFindForm() {
        let gtData = {
            "gtype":     this.domain.imSetup.gtype,
            "stockRoom": this.domain.imSetup.stockRoom,
            "readOnly":  false
        };
        openAssetNumberFindForm(this, false, gtData);
        angular.element('#assetNumberQuery').modal('show');
        angular.element('#assetNumberQuery').on('hide.bs.modal', () => {
            angular.element('#assetNumberQuery').on('hide.bs.modal', () => {
            });
        });
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        const self = this;
        if (selectedRows && selectedRows[0].toolNum) {
            self.record.toolNum = selectedRows[0].toolNum;
            self.dataChanged();
            this.record.stockRoomLocation = null;
            this.filterStockRoomLocationDropDownList(selectedRows[0]);
        }
        angular.element('#assetNumberQuery').modal('hide');
    }

    openPoNumberFindForm() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);
        angular.element('#poNumberQuery').on('hide.bs.modal', () => {
            angular.element('#poNumberQuery').on('hide.bs.modal', () => {
            });
        });
    }

    poNumberFindFormGridClickOK(data) {
        angular.element('#poNumberQuery').modal('hide');
        this.record.poNumber = data[0].poNumber;
        this.record.partNumber = data[0].partNumber;
        this.record.siteCode = data[0].siteCode;
        this.record.supplier = data[0].supplier;
        this.record.poLine = data[0].poLine;
        this.record.poReleaseNum = data[0].releaseNum;
        this.enableDisableWoRecFld();
        if (this.record.partNumber) {
            this.getAdditionalPartData();
        }
        this.getSupplierName(this.record.supplier);
    }

    filterStockRoomLocationDropDownList(gtMaster) {
        if (gtMaster.useAssetStockLocRel === "T") {
            let params = {
                "businessUnit": gtMaster.businessUnit,
                "toolNum":      gtMaster.toolNum
            };
            this.dataService.getAssetToStockRoomLocationRelList(params)
                .then(data => {
                    data = data.data;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element( '#gtMasterStockRoomLocationWarningModal' ).modal( 'show' );
                    } else {
                        let stockRoomLocationRelationList = data.assetToStockRoomLocationList.map(row =>
                            row.location + "#" + row.gtype + "#" + row.stockRoom);
                        this.gtLocationList = this.domain.gtLocationList.filter(row =>
                            stockRoomLocationRelationList.includes(row.location + "#" + row.gtype + "#" + row.stockRoom));
                        if (this.gtLocationList.length === 1) {
                            this.record.stockRoomLocation = this.gtLocationList[0].location;
                        }
                        this.gtLocationList.unshift({});
                    }
                });
        } else {
            if (lodash.size(this.domain.gtLocationList) > 0) {
                this.gtLocationList = this.domain.gtLocationList.filter(row => row.gtype == gtMaster.gtype && row.stockRoom == gtMaster.stockRoom);
            } else {
                this.gtLocationList = [];
            }
            this.gtLocationList.unshift({});
        }
    }

    clearPoRelatedData() {
        this.record.poLine = "";
        this.record.poReleaseNum = "";
        this.record.siteCode = '';
        this.record.supplier = '';
        if (!this.record.workOrder) {
            this.record.partNumber = '';
            this.record.partBuyer = "";
            this.record.partPlanner = "";
            this.record.partDesc = "";
            this.record.supplierName = "";
            this.record.shelfLife = "";
            this.record.msdsNumber = "";
            this.record.roomLifeMinutes = "";
            this.record.requalificationLimit = "";
            this.record.shelfLifeWarningDays = "";
            // mslLevel default value is 1(From Database)
            this.record.mslLevel = "1";
            this.record.shelfLifeWarningHours = "";
            this.record.shelfLifeExpirationDate = "";
            this.record.remainingRoomMinutes = "";
            this.record.shelfLifeWipExpirationDate = "";
            this.record.shelfLifeDaysWip = "";
            this.record.roomLifeWarningMinutes = "";
            this.record.coolerLifeMinutes = "";
            this.record.coolerLifeWarningMinutes = "";
            this.record.itemMasterUom = "";
        }
    }

    getDataByPoNumber() {
        if (!this.record.poNumber || this.record.receiverNumber || this.record.workOrder) {
            // this.record.poNumber = '';
            // this.clearPoRelatedData();

            return;
        }
        let params = {
            "poNumber":      this.record.poNumber,
            "releaseNumber": this.record.poReleaseNum,
            "poLineNumber":  this.record.poLine,
            "businessUnit":  this.userData.businessUnit,
        };
        this.dataService.getPoNumberList(params)
            .then(result =>  result.data)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.poLineItemList && data.poLineItemList.length) {
                    this.record.poNumber = data.poLineItemList[0].poNumber;
                    this.record.partNumber = data.poLineItemList[0].partNumber;
                    this.record.siteCode = data.poLineItemList[0].siteCode;
                    this.record.supplier = data.poLineItemList[0].supplier;
                    this.record.poLine = data.poLineItemList[0].poLine;
                    this.record.poReleaseNum = data.poLineItemList[0].releaseNum;
                    if (this.record.partNumber) {
                        this.getAdditionalPartData();
                    }
                    this.getSupplierName(this.record.supplier);
                } else {
                    this.clearPoRelatedData();
                }
            });
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.copyRecordWIP = false;
        this.domain.newRecord = false;
    }

    // copyRecord Code start
    generateCopyRecord() {
        this.memoEdited = false;
        this.record = {} ;
        this.record = angular.copy(this.domain.currentSelectedIM);
        this.record.inventoryItemNumber = "";
        this.record.container = "";
        this.record.requalificationPerformed = 0;
        if (!this.domain.copyPRNtoNewRecord) {
            this.record.preReleaseNumber = "";
        }
        this.record.revisedBy = this.userData.loginId;
        this.record.dateRevised = null;
        this.record.revision = 1;
        this.record.commentMtsn = 0;
        this.record.tcmInventoryPk = 0;
        this.record.containerOpened = this.record.containerOpened ? this.record.containerOpened : "F";
        this.record.dateOfInventory = this.dateToFrmtDateDetailed(new Date().setSeconds(0, 0));
        this.formatForUi(this.record);
        return this.generateCopyOfAttachments(this.record);
    }

    generateCopyOfAttachments(record) {
        let attachmentPromise = Promise.resolve();
        if (record.attachmentGrp && record.attachmentGrp > 0) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };
            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'TCM';
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = record.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = record.attachmentGrp;
            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'TCM';
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
            attachmentPromise = this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    record.attachmentGrp = result.data;
                    this.inventoryMasterAttachSettings.attachmentGrp = record.attachmentGrp;
                } );
        }
        return attachmentPromise;
    }

    // Copy Code End

    openRecNumberFindForm() {
        this.findFormLoaded.receiver = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#receiverQuery').modal('show');
            openReceiverFindForm(this);
        }, 0);
    }

    queryCurrentReceiverNumber(onQuerySuccess) {
        if (!this.receiverNumberList) {
            let receiverQueryParams = {
                "receiverNumber":  "",
                "businessUnit":    this.record.businessUnit || this.userData.businessUnit,
                "isNotTraceble":   false,
                "isSerialized":    false,
                "isLotControlled": false
            };

            this.dataService.findReceiverList( receiverQueryParams ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.receiverNumberList = data.data.receiverList ? data.data.receiverList : [];
                    let result = this.receiverNumberList.filter(item => item.receiverNum == this.record.receiverNumber);
                    if (result.length > 0) {
                        onQuerySuccess(result[0]);
                    } else {
                        onQuerySuccess(null);
                    }
                }
            });
        } else {
            let result = this.receiverNumberList.filter(item => item.receiverNum == this.record.receiverNumber);
            if (result.length > 0) {
                onQuerySuccess(result[0]);
            } else {
                onQuerySuccess(null);
            }
        }
    }

    receiverFindFormGridClickOK(selectedRow) {
        angular.element('#receiverQuery').modal('hide');
        if (selectedRow.inspStatus.toUpperCase() != "C") {
            this.record.receiverNumber = selectedRow.receiverNum;
            this.record.poNumber = selectedRow.poNumber ? selectedRow.poNumber.toUpperCase() : selectedRow.poNumber;
            this.record.poReleaseNum = selectedRow.releaseNum;
            this.record.poLine = selectedRow.lineNumber;
            this.record.contract = selectedRow.contract;
            this.record.project = selectedRow.wdsProject;
            this.record.supplier = selectedRow.supplier;
            this.record.siteCode = selectedRow.siteCode;
            this.record.partNumber = selectedRow.partNumber;
            this.record.purchasingUom = selectedRow.purchasingUom;
            this.domain.associatedRecordQty = selectedRow.lotQty;
            this.domain.risn = selectedRow.risn;
            this.record.purchasingUom = selectedRow.unitOfMeasure;
            this.record.receiverQuantity = selectedRow.lotQty;
            if (this.record.partNumber) {
                this.getAdditionalPartData();
            }
            this.getSupplierName(this.record.supplier);
            this.dataChanged();
        } else {
            this.completedReceiverWarning();
        }
    }

    findReceiverOnBlur () {
        if (this.record && this.record.receiverNumber) {
            this.queryCurrentReceiverNumber(receiverData => {
                if (receiverData) {
                    if (receiverData.inspStatus.toUpperCase() == "C") {
                        this.completedReceiverWarning();
                    } else {
                        this.record.receiverNumber = receiverData.receiverNum;
                        this.record.poNumber = receiverData.poNumber ? receiverData.poNumber.toUpperCase() : receiverData.poNumber;
                        this.record.poReleaseNum = receiverData.releaseNum;
                        this.record.poLine = receiverData.lineNumber;
                        this.record.contract = receiverData.contract;
                        this.record.project = receiverData.wdsProject;
                        this.record.supplier = receiverData.supplier;
                        this.record.siteCode = receiverData.siteCode;
                        this.record.partNumber = receiverData.partNumber;
                        this.record.purchasingUom = receiverData.purchasingUom;
                        this.domain.associatedRecordQty = receiverData.lotQty;
                        this.domain.risn = receiverData.risn;
                        this.record.purchasingUom = receiverData.unitOfMeasure;
                        this.record.receiverQuantity = receiverData.lotQty;
                        if (this.record.partNumber) {
                            this.getAdditionalPartData();
                        }
                        this.getSupplierName(this.record.supplier);
                    }
                }
            });
        }
    }

    completedReceiverWarning() {
        this.messageDialogBoxService.show("INVENTORY_MASTER_RECORDS_CANNOT_BE_CREATED_ON_A_COMPLETED_RECEIVER", this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
            this.record.receiverNumber = "";
            angular.element('#receiverNumberFld').focus();
        });
    }

    findWoOnBlur() {
        if (this.record && this.record.workOrder) {
            let params = {
                "workOrder":    this.record.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getWorkOrder(params).then(data => {
                if (data.data.workOrder) {
                    this.record.partNumber = data.data.workOrder.partNumber;
                    this.domain.associatedRecordQty =  data.data.workOrder.orderQty;
                    if (data.data.workOrder.lotCode) {
                        this.record.lotCode = data.data.workOrder.lotCode;
                    }
                    if (this.record.partNumber) {
                        this.getAdditionalPartData();
                    }
                }
            });
        }
    }

    findPartNumberOnBlur() {
        if (this.record && this.record.partNumber) {
            let params = {
                "partNumber":   this.record.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getPartNumberList(params).then(data => {
                if ( data.data.gItemMasterList && data.data.gItemMasterList.length > 0 ) {
                    let partNumberData = data.data.gItemMasterList ? data.data.gItemMasterList[0] : {};
                    this.record.partNumber = partNumberData.partNumber;
                    if (this.record.partNumber) {
                        this.getAdditionalPartData();
                    }
                } else {
                    this.warningMessage = this.vari[0].INVALID_PN;
                    this.record.partNumber = "";
                    angular.element('#warningMess').modal('show');
                }
            });
        }
    }

    findStorageLocationOnBlur(clearStockRoomLocation) {
        if (clearStockRoomLocation) {
            this.record.stockRoomLocation = null;
        }
        if (this.record && this.record.toolNum) {
            let params = {
                "toolNum":      this.record.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findAssetNumberList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element('#warningMess').modal('show');
                    this.gtLocationList = [];
                    return;
                }
                let valid = (data.data.gtMasterList && data.data.gtMasterList.length > 0);
                if (!valid && this.domain.imSetup.toolNumValidate !== 'O') {
                    this.warningMessage = this.vari[0].INVALID_TOOL_NUMBER;
                    this.record.toolNum = "";
                    this.gtLocationList = [];
                    angular.element('#warningMess').modal('show');
                } else {
                    this.filterStockRoomLocationDropDownList(data.data.gtMasterList[0]);
                }
            });
        } else if (clearStockRoomLocation) {
            this.gtLocationList = [];
        }
    }

    insertPartNumber() {
        this.findFormLoaded.partNumber = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.partNumber = selectedRow[0].partNumber;
            if (this.record.partNumber) {
                this.getAdditionalPartData();
            }
            this.dataChanged();
        }
    }

    openWorkOrderFindForm () {
        this.findFormLoaded.workOrder = true;
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind ( selectedRow ) {
        angular.element("#WorkOrderFind").modal("hide");
        if (selectedRow) {
            this.record.workOrder = selectedRow.workOrder;
            this.record.priorityRating = selectedRow.priorityRating;
            this.record.partNumber = selectedRow.partNumber;
            this.record.customerId = selectedRow.customerId;
            this.record.project = selectedRow.project;
            this.domain.associatedRecordQty = selectedRow.orderQty;
            if (selectedRow.lotCode) {
                this.record.lotCode = selectedRow.lotCode;
            }
            if (this.record.partNumber) {
                this.getAdditionalPartData();
            }
            this.dataChanged();
        }
    }

    enableDisableWoRecFld() {
        if (this.record.poNumber && (this.domain.newRecord && !this.domain.copyRecordWIP)) {
            this.poNumChanged = true;
        } else {
            this.poNumChanged = false;
        }
    }

    drilldownInfoOpen(fieldName) {
        let caption = "";
        let type = "";
        let value = "";
        switch (fieldName) {
            case "PLANNER":
                value = this.record.partPlanner;
                caption = this.vari[0].PLANNER;
                type = this.enums.INFO_DRILLDOWN_TYPE.PLANNER;
                break;
            case "BUYER":
                value = this.record.partBuyer;
                caption = this.vari[0].BUYER;
                type = this.enums.INFO_DRILLDOWN_TYPE.BUYER;
                break;
            case "RECEIVED_BY":
                value = this.record.receivedBy;
                caption = this.vari[0].RECEIVED_BY;
                type = this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO;
                break;
            case "INSPECTED_BY":
                value = this.record.inspectedBy;
                caption = this.vari[0].INSPECTED_BY;
                type = this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO;
                break;
            case "REVISED_BY":
                value = this.record.revisedBy;
                caption = this.vari[0].ASSIGNED_TO;
                type = this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO;
                break;
            default:
                break;
        }
        this.findFormLoaded.infoDrillDown = true;
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(value, caption, type);
        }, 0);
    }

    getColumns(lang) {
        return [
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.INVENTORY_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang.INVENTORY_STATUS
            }
        ];
    }

    getSupplierName(supplier) {
        if (supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     supplier
            };
            this.dataService.getSupplierName(params).then(data =>{
                this.record.supplierName = data.data.supplierName;
            });
        }
    }

    getPartNumberInfo () {
        if (this.record && this.record.partNumber) {
            let params = {
                "partNumber":   this.record.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    let itemMaster = data.data.itemMaster || {};
                    this.record.partDesc = itemMaster.partDesc;
                }
            });
        }
    }

    clickNoOnSoftWarningForCreate() {
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            $('#containerInput').focus();
        }, 300);
    }

    /*    workOrderModified() {
        if (this.record.workOrder) {
            let params = {
                "workOrder":    this.record.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getWorkOrder(params).then(data => {
                if (data.data.message) {
                    //Do not display message otherwise it will bother the user while typing the workorder manually
                    // this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    // angular.element('#warningMessNcIdent').modal('show');
                } else if (data.data.workOrder) {
                    let workOrder = data.data.workOrder;
                    this.record.partNumber = workOrder.partNumber;
                    this.loadPartNumberDetails(workOrder.partNumber);
                }
            });
        }
    }

    loadPartNumberDetails(partNumber) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.partInfoFromItemMaster(data.data.itemMaster, data.data.itemMasterExt);
                }
            });
        }
    }

    partInfoFromItemMaster(rec, recExt) {
        this.record.requalificationLimit = recExt ? recExt.requalificationLimit : null;
        this.record.partPlanner = rec.partPlanner;
        this.record.partDesc = rec.partDesc;
        this.record.shelfLife = rec.shelfLife;
        this.record.partBuyer = rec.partBuyer;
        this.record.roomLifeMinutes = recExt ? recExt.roomLifeMinutes : null;
        this.record.msdsNumber = rec.msdsNumber;
        // mslLevel default value is 1(From Database)
        this.record.mslLevel = rec.mslLevel ? rec.mslLevel : '1';
        this.record.shelfLifeWarningDays = recExt ? recExt.shelfLifeWarningDays : null;
        this.record.shelfLifeWarningHours = this.record.shelfLifeWarningDays ? this.record.shelfLifeWarningDays * 24 : null;
        this.record.remainingRoomMinutes = this.record.roomLifeMinutes ? this.record.roomLifeMinutes : null;
        this.record.shelfLifeDaysWip = recExt.shelfLifeDaysWip;
        if (this.record.shelfLife) {
            this.record.shelfLifeExpirationDate = new Date();
            this.record.shelfLifeExpirationDate.setDate(this.record.shelfLifeExpirationDate.getDate() + this.record.shelfLife);
        } else {
            this.record.shelfLifeExpirationDate = "";
        }
        this.record.roomLifeWarningMinutes = recExt ? recExt.roomLifeWarningMinutes : null;
        this.record.coolerLifeMinutes = recExt ? recExt.coolerLifeMinutes : null;
        this.record.coolerLifeWarningMinutes = recExt ? recExt.coolerLifeWarningMinutes : null;
    } */

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.memoEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.disableEditRecord()';
        editorConfig.bindingOptions = {
            "value":    'vm.memoText',
            "readOnly": 'vm.disableEditRecord()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateExpirationDate() {
        if (this.record.shelfLife) {
            if (this.record.manufactureDate) {
                let d = new Date(this.dateToFrmtDate(this.record.manufactureDate));
                d.setDate((d.getDate() + this.record.shelfLife));
                this.record.shelfLifeExpirationDate = new Date(d);
            } else {
                let d = new Date(this.dateToFrmtDate(this.record.dateOfInventory));
                d.setDate((d.getDate() + this.record.shelfLife));
                this.record.shelfLifeExpirationDate = new Date(d);
            }
        } else {
            this.record.lifeLimitExpDate = null;
        }
        if (this.record.lifeLimitDays) {
            if (this.record.manufactureDate) {
                let d = new Date(this.dateToFrmtDate(this.record.manufactureDate));
                d.setDate((d.getDate() + this.record.lifeLimitDays));
                this.record.lifeLimitExpDate = new Date(d);
            } else {
                let d = new Date(this.dateToFrmtDate(this.record.lifeLimitExpDate));
                d.setDate((d.getDate() + this.record.lifeLimitDays));
                this.record.lifeLimitExpDate = new Date(d);
            }
        } else {
            this.record.lifeLimitExpDate = null;
        }
    }

    disablePoNumberFields() {
        return this.disableFldBasedOnCondition() || this.record.workOrder || this.record.receiverNumber;
    }

    isOnlyNullOrEmpty(field) {
        return ((field == null || field == "") && field != "0");
    }

    isPoNumberFieldsEmpty() {
        return this.isOnlyNullOrEmpty(this.record.poNumber) && this.isOnlyNullOrEmpty(this.record.poReleaseNum) && this.isOnlyNullOrEmpty(this.record.poLine);
    }

    validateInitContainerQty(value) {
        let validateResult = {
            "validation":     true,
            "warningMessage": ""
        };
        let minNumber = 0, maxNumber = 10000000000;
        if (Number.isNaN(value) || this.isNullOrUndefined(value)) {
            if (this.isNullOrUndefined(value)) {
                validateResult.warningMessage = this.getVariMessage("INITIAL_CONTAINER_QTY_BLANK");
            } else {
                validateResult.warningMessage = this.getVariMessage("INVALID_NUMERIC_FORMAT");
            }
            validateResult.validation = false;
        } else if (value <= minNumber) {
            validateResult.warningMessage = this.getVariMessage("INITIAL_CONTAINER_QUANTITY_MIN").replace('%1%', minNumber.toString());
            validateResult.validation = false;
        } else if (value >= maxNumber) {
            validateResult.warningMessage = this.getVariMessage("INITIAL_CONTAINER_QUANTITY_MAX").replace('%1%', maxNumber.toString());
            validateResult.validation = false;
        }
        return validateResult;
    }

    initContainerClickOk() {
        let initConainerQtyValidation = this.validateInitContainerQty(this.initContainerQtyFromModal);

        if (initConainerQtyValidation.validation == true) {
            angular.element('#initContainerQtyModal').modal('hide');
            this.handleInventoryRecordChange();
            this.findStorageLocationOnBlur();
        } else {
            this.messageDialogBoxService.show(initConainerQtyValidation.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.timeout(() => {
                    angular.element("#initContainerQtyInModal").focus();
                }, 100);
            });
        }
    }

    initContainerClickCancel() {
        angular.element('#initContainerQtyModal').modal('hide');
        this.cancelChanges();
    }

    getNextContainerVal() {
        super.getNextContainerVal(this.record.lotCode, this.record.partNumber).then(container => {
            this.record.container = container;
        });
    }
}

export default inventoryController;
