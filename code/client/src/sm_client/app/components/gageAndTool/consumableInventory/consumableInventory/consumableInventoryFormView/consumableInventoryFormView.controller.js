// LINT_TAG 1E6D73C3928F40B16C7FAE81CDE7870C26EC05D5EDCE863C191A7D8E7CA9DA01
'use strict';

import ConsumableInventoryController from '../consumableInventory.controller';
import { openConsumableItemFindForm } from '../../../../common/consumableItemFindForm/consumableItemFindForm.controller';

class ConsumableInventoryFormViewController extends ConsumableInventoryController {
    constructor(dataService, consumableInventoryDomain, consumableInventoryFormViewService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("consumableinventoryformview", dataService, consumableInventoryDomain, consumableInventoryFormViewService, $state, $q, $scope, $timeout, messageDialogBoxService);
        let self = this;
        this.consumableInventoryFormViewService = consumableInventoryFormViewService;
        if (this.domain.newRecord) {
            this.record = {};
        } else if (this.domain.currentSelectedRecord) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.record.lastActivity = this.frmtDateToDate(this.record.lastActivity);
        } else {
            this.record = null;
        }
        this.activateAttachmentAndComments();
        this.makeStockRoomLocationListForDropDown();

        $scope.$on('CREATE_DATA', (event, arg) => {
            self.record = {};
            self.activateAttachmentAndComments();
        });
        $scope.$on('SAVE_DATA', (event, arg) => {
            self.validateAndSaveData();
        });
        $scope.$on('RECORD_CHANGED', (event, arg) => {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.record.lastActivity = self.frmtDateToDate(self.record.lastActivity);
            self.activateAttachmentAndComments();
        });
    }

    activateAttachmentAndComments() {
        this.loadComments();
        this.initializeAttachmentBar();
    }

    canEdit() {
        return this.record && this.domain.active && this.domain.userHasEditAccess;
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    openConsumableItemFindForm() {
        openConsumableItemFindForm(this);
    }

    consumableItemFindFormGridClickOK(row) {
        if (row) {
            this.record.itemNumber = row.itemNumber;
            this.record.itemDesc = row.itemDesc;
            this.record.cost = row.cost;
            this.qtyOnHandChange();
        }
    }

    qtyOnHandChange() {
        this.valueChanged();
        let cost = this.isNullOrEmpty(this.record.cost) ? 0 : this.record.cost;
        let qtyOnHand = this.isNullOrEmpty(this.record.qtyOnHand) ? 0 : this.record.qtyOnHand;
        let extendedCost = parseFloat(cost * qtyOnHand).toFixed(4);
        if (extendedCost > 99999999999.9999 || extendedCost < -99999999999.9999) {
            this.messageDialogBoxService.show(this.vari[0].INVALID_NUMERIC_RANGE_MIN_MAX.replace('%1%', "-99999999999.9999").replace('%2%', "99999999999.9999"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("qtyOnHand");
            });
        } else {
            this.record.extendedCost = extendedCost;
        }
    }

    validateAndSaveData() {
        if (this.isNullOrEmpty(this.record.itemNumber)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_CONSUMABLE_ITEM_NUM"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("itemNumber");
            });
        } else {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.saveData(this.record);
        }
    }

    makeStockRoomLocationListForDropDown() {
        this.getStockRoomLocationList().then(() => {
            if (this.domain.stockRoomLocationList) {
                this.stockRoomLocationList = angular.copy(this.domain.stockRoomLocationList).map(item => ({
                    "id":   item.location,
                    "name": item.location + (item.locationDesc ? (' - ' + item.locationDesc) : '')
                }))
                    .sort((item1, item2) => item1.name < item2.name);
            } else {
                this.stockRoomLocationList = [];
            }
        });
    }

    getStockRoomLocationList() {
        if (!this.domain.stockRoomLocationList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit,
            };
            return this.consumableInventoryFormViewService.listStockRoomLocation(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.stockRoomLocationList = data.gtLocationList ? data.gtLocationList : [];
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    saveAttachment(attachmentGrp) {
        this.valueChanged();
        this.record.attachmentGrp = attachmentGrp;
    }

    initializeAttachmentBar() {
        this.attachmentSettings = {
            "isViewOnly":          !this.canEdit(),
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       this.record ? this.record.attachmentGrp : 0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.attachmentSettings);
        this.domain.allAttachmentBarSettings = [ this.attachmentSettings ];
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.valueChanged();
                    self.domain.commentsUpdated = true;
                }
            });
        };
        editorConfig.readOnly = '!vm.canEdit()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.comments',
            "readOnly": '!vm.canEdit()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    loadComments() {
        this.domain.comments = "";
        if (this.record) {
            let params = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         this.record.commentsMtsn,
                "businessUnit": this.record.businessUnit
            };
            if (!this.isNullOrEmpty(params.mtsn)) {
                this.consumableInventoryFormViewService.getMemoText(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.comments = data.memoHtml;
                    }
                });
            }
        }
        this.domain.commentsUpdated = false;
    }

    cleanup(eventType, event) {
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (this.domain.recordEdited) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default ConsumableInventoryFormViewController;