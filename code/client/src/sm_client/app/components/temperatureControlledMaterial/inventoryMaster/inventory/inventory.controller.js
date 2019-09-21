// LINT_TAG 8C5726C9696D3C66F83BABA919802658D1E231EFF95529774BD05DE75EAEF0B2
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

import moment from 'moment';

class inventoryController extends InventoryMasterController {
    constructor(inventoryService, dataService, $state, inventoryMasterDomain, $stateParams, $q, $scope, $compile, $timeout, inventoryMasterService, messageDialogBoxService) {
        super('inventory', dataService, $state, $q, $scope, inventoryMasterDomain, inventoryMasterService, $stateParams, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.inventoryService = inventoryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.inventoryMasterService = inventoryMasterService;
        this.memoEdited = false;
        this.memoText = '';
        this.findFormLoaded = {};
        this.poNumChanged = false;

        const self = this;

        if (this.domain.newRecord && !this.domain.copyRecordWIP) {
            self.record = {};
            self.memoText = '';
            self.memoEdited = false;
            self.record.poReleaseNum = 0;
            self.record.receivedBy = this.userData.loginId;
            self.record.containerOpened = "F";
            self.record.inventoryStatus = this.domain.defaultForNewStatus;
            self.record.requalificationPerformed = 0;
            self.record.revision = 1;
            self.record.revisedBy = this.userData.loginId;
            self.record.dateRevised = null;
        } else if (self.domain.newRecord && self.domain.copyRecordWIP) {
            self.generateCopyRecord();
        } else {
            self.record = angular.copy(this.domain.currentSelectedIM);
            self.formatForUi(self.record);
            self.getMemoText();
        }

        $scope.$on('INVENTORY_MASTER_RECORD_CHANGED', (event) => {
            self.setAttachmentConfig();
            self.poNumChanged = false;
            if (this.domain.newRecord && !this.domain.copyRecordWIP) {
                self.record = {};
                self.memoText = '';
                self.memoEdited = false;
                self.record.poReleaseNum = 0;
                self.record.receivedBy = this.userData.loginId;
                self.record.containerOpened = "F";
                self.record.requalificationPerformed = 0;
                self.record.revision = 1;
                self.record.revisedBy = this.userData.loginId;
                self.record.inventoryStatus = this.domain.defaultForNewStatus;
                self.inventoryMasterAttachSettings.attachmentGrp = 0;
                self.record.dateRevised = null;
            } else if (self.domain.newRecord && self.domain.copyRecordWIP) {
                self.generateCopyRecord();
            } else {
                self.record = angular.copy(this.domain.currentSelectedIM);
                self.formatForUi(self.record);
                self.getMemoText();
                if (self.inventoryMasterAttachSettings) {
                    self.inventoryMasterAttachSettings.attachmentGrp = self.record.attachmentGrp;
                }
                self.loadSideData();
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

        this.setAttachmentConfig();
        this.existingInvRecGridContainer = "existingInvRecGridContainer";
        this.loadSideData();
    }

    loadSideData() {
        this.getPartNumberInfo();
        if (this.record) {
            this.getSupplierName(this.record.supplier);
        }
    }

    disableField() {
        return !this.domain.newRecord || this.domain.pwAdmin.limitChangeInventoryStatusOnly === 'T' || this.domain.isScreenReadOnly;
    }

    disableFieldAdvanced() {
        return !this.domain.newRecord || this.domain.pwAdmin.limitChangeInventoryStatusOnly === 'T' || this.domain.isScreenReadOnly || this.domain.copyRecordWIP;
    }

    showToolNumAsterisk() {
        return this.domain.imSetup && this.domain.imSetup.reqToolNum === 'T' && this.domain.imSetup.toolNumValidate === 'V';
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
                            $("#inventoryTabMemo").html(data.data.memoHtml);
                        });
                        this.prevMemoText = data.data.memoHtml;
                    }
                });
        } else {
            this.memoText = '';
            $("#inventoryTabMemo").html('');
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
        this.dataService.getAdditionalPartData(params).then(data => {
            $log.info("getAdditionalPartData results: ", data);
            self.record.partBuyer = data.data.partBuyer;
            self.record.partPlanner = data.data.partPlanner;
            self.record.partDesc = data.data.partDesc;
            self.record.supplierName = data.data.supplierName;
            self.record.shelfLife = data.data.shelfLife;
            self.record.msdsNumber = data.data.msdsNumber;
            self.record.roomLifeMinutes = data.data.roomLifeMinutes;
            self.record.requalificationLimit = data.data.requalificationLimit;
            self.record.shelfLifeWarningDays = data.data.shelfLifeWarningDays;
            self.record.shelfLifeDaysWip = data.data.shelfLifeDaysWip;
            self.record.mslLevel = data.data.mslLevel;
            self.record.requireManufactureDate = data.data.requireManufactureDate;
            if (self.record.shelfLifeWarningDays) {
                self.record.shelfLifeWarningHours = self.record.shelfLifeWarningDays * 24;
            }
            if (self.record.shelfLife) {
                self.record.shelfLifeExpirationDate = new Date();
                self.record.shelfLifeExpirationDate.setDate(self.record.shelfLifeExpirationDate.getDate() + self.record.shelfLife);
            } else {
                self.record.shelfLifeExpirationDate = null;
            }
            if (self.record.roomLifeMinutes) {
                self.record.remainingRoomMinutes = self.record.roomLifeMinutes;
            } else {
                self.record.remainingRoomMinutes = null;
            }
        });

        self.formatForUi(self.record);
    }

    dataChanged() {
        this.domain.recordEdited = true;
    }

    getNextContainerVal() {
        let params = {
            "lotCode": this.record.lotCode
        };
        this.dataService.getMaxContainerVal(params)
            .then(data => {
                this.record.container = '' + (parseInt(data.data.maxContainerValue) + 1);
            })
            .catch(() => {
                this.record.container = '1';
            });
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
        $('#inventoryTabMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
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

        let params = {
            "inventory": {
                ...this.record,
                "rStatus": this.domain.newRecord ? 'A' : this.record.rStatus,
            },
            "businessUnit":       this.userData.businessUnit,
            "commentUpdated":     this.prevMemoText == this.memoText  && !this.domain.copyRecordWIP ? false : true,
            "commentText":        this.removeHeadAndBodyTagsFromHTML(this.memoText),
            "isNew":              this.domain.newRecord,
            "validationSuppress": validationSuppress ? true : false,
            "acceptedWarn":       acceptedWarn ? true : false
        };
        params.inventory.inventoryItemNumber =  this.domain.newRecord ? this.record.lotCode + '/' + this.record.container : this.record.inventoryItemNumber;

        self.formateBeforeSaving(params);

        self.validateBeforeSave(self.record)
            .then(validationData => {
                if (validationData.data === true) {
                    self.dataService.saveOrUpdateInventory(params).then(data => {
                        if (data.data.message === 'DUPLICATE_INVENTORY') {
                            self.messageDialogBoxService.show("DUPLICATE_INVENTORY_EXISTS", self.enums.MESSAGE_DIALOG_BOX.OK);
                            angular.element('#containerInput').focus();
                        } else if (data.data.message === 'SIMILAR_INVENTORY_EXIST') {
                            this.existingInvRecData = data.data.existingInvRecs;
                            angular.element("#similarExistingRecModal").modal("show");
                            this.existingInvRecGridConfig = this.getExistingInvRecGridConfig();
                        } else if (data.data.message === "THE_ASSOCIATED_RECIVER_IS_CURRENTLY_BEING_EDITED") {
                            let userInfo = data.data.riLockedBy + (data.data.fname ? ", " + data.data.fname + " " + data.data.lname : "");
                            let warningMessage = self.vari[0].THE_ASSOCIATED_RECIVER_IS_CURRENTLY_BEING_EDITED.replace("%1%", userInfo);
                            self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                                    $('#receiverNumberFld').focus();
                                }, 300);
                            });
                        } else if (data.data.message === "WARN_DAYS_PAST_MANUFACTURE_EXCEEDED") {
                            self.messageDialogBoxService.show(data.data.message, self.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.saveData(true, true);
                                } else {
                                    angular.element('#manufactureDate').focus();
                                }
                            });
                        } else if (data.data.messageType == 'ERROR' && data.data.message !== null) {
                            self.messageDialogBoxService.show(data.data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                            angular.element('#containerInput').focus();
                        } else if (data.data.inventory) {
                            data.data.inventory = Object.assign(self.record, data.data.inventory);
                            self.domain.currentSelectedIM = data.data.inventory;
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
                            self.clearFlags();
                            this.domain.allInventoryStatusList.forEach(row => {
                                if (row.title == self.domain.currentSelectedIM.inventoryStatus) {
                                    self.domain.currentSelectedIM.statusType = row.status;
                                }
                            });
                            self.record = angular.copy(self.domain.currentSelectedIM);
                            self.formatForUi(self.record);
                            if (data.data.message) {
                                self.messageDialogBoxService.show(data.data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        }
                    });
                } else {
                    if (validationData.warningMessage) {
                        self.messageDialogBoxService.show(validationData.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);

                        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                            angular.element(validationData.focusElement).focus();
                        }, 0);
                    }
                }
            });
    }

    showShelfWarningMessage() {
        const self = this;
        return moment(self.record.shelfLifeExpirationDate).isBefore(moment().add(self.record.shelfLifeWarningDays, 'd')) && self.record.shelfLifeWarningDays;
    }

    formatForUi(record) {
        const self = this;
        if (record.shelfLifeWarningDays) {
            record.shelfLifeWarningHours = record.shelfLifeWarningDays * 24;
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

        if (typeof record.dateReceiverCompleted === 'string') {
            record.dateReceiverCompleted = new Date(record.dateReceiverCompleted);
        }

        if (typeof record.manufactureDate === 'string') {
            record.manufactureDate = new Date(record.manufactureDate);
        }

        if (typeof record.shelfLifeWipExpirationDate === 'string') {
            record.shelfLifeWipExpirationDate = new Date(record.shelfLifeWipExpirationDate);
        }

        self.domain.currentSelectedIM.shelfLifeExpirationDate = record.shelfLifeExpirationDate;
    }

    validateBeforeSave(inventory) {
        const self = this;
        return new Promise((resolve, reject) => {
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
            } else if (!inventory.toolNum) {
                if (self.domain.imSetup.reqToolNum === 'T') {
                    resolve({ "warningMessage": "TOOL_NUM_REQUIRED", "data": false, "focusElement": '#toolNumInput' });
                } else {
                    resolve({ "data": true });
                }
            } else if (inventory.requireManufactureDate == 'T' && !inventory.manufactureDate) {
                resolve({ "warningMessage": "PLEASE_ENTER_MANUFACTURE_DATE", "data": false, "focusElement": '#manufactureDate' });
            } else {
                if (!inventory.workOrder && !inventory.receiverNumber) {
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
                                resolve({ "data": true });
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
                            resolve({ "data": true });
                        }
                    });
                    // resolve({ "data": true });
                }
            }
        });
    }

    openAssetNumberFindForm() {
        openAssetNumberFindForm(this, false);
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

    getDataByPoNumber() {
        if (!this.record.poNumber || this.record.receiverNumber || this.record.workOrder) {
            // this.record.poNumber = '';
            // this.record.partNumber = '';
            // this.record.siteCode = '';
            // this.record.supplier = '';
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
                    this.record.partNumber = '';
                    this.record.siteCode = '';
                    this.record.supplier = '';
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
        this.record.preReleaseNumber = "";
        this.record.revisedBy = this.userData.loginId;
        this.record.dateRevised = null;
        this.record.revision = 1;
        this.record.commentMtsn = 0;
        this.record.tcmInventoryPk = 0;
        this.record.containerOpened = this.record.containerOpened ? this.record.containerOpened : "F";
        this.record.dateOfInventory = this.dateToFrmtDate(new Date());
        this.formatForUi(this.record);
        this.gernateCopyOfAttachments(this.record);
    }

    gernateCopyOfAttachments(record) {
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
            let promise = this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    record.attachmentGrp = result.data;
                    this.inventoryMasterAttachSettings.attachmentGrp = record.attachmentGrp;
                } );
        }
    }

    // Copy Code End

    openRecNumberFindForm() {
        this.findFormLoaded.receiver = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#receiverQuery').modal('show');
            openReceiverFindForm(this);
        }, 0);
    }

    receiverFindFormGridClickOK(selectedRow) {
        angular.element('#receiverQuery').modal('hide');
        this.record.receiverNumber = selectedRow.receiverNum;
        this.record.poNumber = selectedRow.poNumber ? selectedRow.poNumber.toUpperCase() : selectedRow.poNumber;
        this.record.poReleaseNum = selectedRow.releaseNum;
        this.record.poLine = selectedRow.lineNumber;
        this.record.contract = selectedRow.contract;
        this.record.project = selectedRow.wdsProject;
        this.record.supplier = selectedRow.supplier;
        this.record.siteCode = selectedRow.siteCode;
        this.record.partNumber = selectedRow.partNumber;
        if (this.record.partNumber) {
            this.getAdditionalPartData();
        }
        this.getSupplierName(this.record.supplier);
        this.dataChanged();
    }

    findReceiverOnBlur () {
        if (this.record && this.record.receiverNumber) {
            let params = {
                "receiverNumber":  this.record.receiverNumber,
                "businessUnit":    this.record.businessUnit || this.userData.businessUnit,
                "isNotTraceble":   false,
                "isSerialized":    false,
                "isLotControlled": false
            };

            this.dataService.findReceiverList( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    let receiverData = data.data.receiverList ? data.data.receiverList[0] : {};
                    this.record.receiverNumber = receiverData.receiverNum;
                    this.record.poNumber = receiverData.poNumber ? receiverData.poNumber.toUpperCase() : receiverData.poNumber;
                    this.record.poReleaseNum = receiverData.releaseNum;
                    this.record.poLine = receiverData.lineNumber;
                    this.record.contract = receiverData.contract;
                    this.record.project = receiverData.wdsProject;
                    this.record.supplier = receiverData.supplier;
                    this.record.siteCode = receiverData.siteCode;
                    this.record.partNumber = receiverData.partNumber;
                    if (this.record.partNumber) {
                        this.getAdditionalPartData();
                    }
                    this.getSupplierName(this.record.supplier);
                }
            } );
        }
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
                    if (this.record.partNumber) {
                        this.getAdditionalPartData();
                    }
                }
            });
        }
    }

    openWoNumberFindForm() {
        this.findFormLoaded.workOrder = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind(selectedRow) {
        angular.element('#WorkOrderFind').modal('hide');
        this.record.workOrder = selectedRow.workOrder;
        this.record.priorityRating = selectedRow.priorityRating;
        this.record.partNumber = selectedRow.partNumber;
        if (this.record.partNumber) {
            this.getAdditionalPartData();
        }
        this.dataChanged();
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
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(value, caption, type);
        }, 0);
    }

    getExistingInvRecGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 250;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        return gridConfig;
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
                    // let itemMasterExt = data.data.itemMasterExt || {};
                    this.record.partDesc = itemMaster.partDesc;
                    // this.record.planner = itemMaster.partPlanner;
                    // this.record.buyer = itemMaster.partBuyer;
                    // this.record.shelfLife = itemMaster.shelfLife;
                    // this.record.shelfLifeDaysWip = itemMasterExt.shelfLifeDaysWip;
                    // this.record.roomLifeMinutes = itemMasterExt.roomLifeMinutes;
                    // this.record.requalificationLimit = itemMasterExt.requalificationLimit;
                    // this.record.mslLevel = itemMaster.mslLevel;
                    // this.record.msdsNumber = itemMaster.msdsNumber;
                }
            });
        }
    }

    clickNoOnSoftWarningForCreate() {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            $('#containerInput').focus();
        }, 300);
    }
}

export default inventoryController;
