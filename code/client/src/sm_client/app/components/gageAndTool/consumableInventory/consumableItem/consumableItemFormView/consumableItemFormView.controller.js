// LINT_TAG BA7B5027201FD47A4C9017B2C0674D378EA47715CD105B501BE142581BAFAF43
'use strict';

import ConsumableItemController from '../consumableItem.controller';
import { openManufacturerFindForm } from '../../../../common/manufacturerFindForm/manufacturerFindForm.controller';

class ConsumableItemFormViewController extends ConsumableItemController {
    constructor(dataService, consumableItemDomain, consumableItemFormViewService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("consumableitemformview", dataService, consumableItemDomain, consumableItemFormViewService, $state, $q, $scope, $timeout, messageDialogBoxService);
        let self = this;
        this.consumableItemFormViewService = consumableItemFormViewService;
        if (this.domain.newRecord) {
            this.record = {};
        } else if (this.domain.currentSelectedRecord) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.record = null;
        }
        this.activateAttachmentAndComments();
        this.makeCategoryListForDropDown();

        $scope.$on('CREATE_DATA', (event, arg) => {
            self.record = {};
            self.activateAttachmentAndComments();
        });
        $scope.$on('SAVE_DATA', (event, arg) => {
            self.validateAndSaveData();
        });
        $scope.$on('RECORD_CHANGED', (event, arg) => {
            self.record = angular.copy(self.domain.currentSelectedRecord);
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

    openManufacturerFindForm() {
        openManufacturerFindForm(this);
    }

    manufacturerFindFormGridClickOK(rows) {
        if (rows) {
            this.record.manufacturer = rows[0].manufacturer;
            this.valueChanged();
        }
    }

    validateAndSaveData() {
        if (this.isNullOrEmpty(this.record.itemNumber)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_CONSUMABLE_ITEM_NUM"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("itemNumber");
            });
        } else {
            this.saveData(this.record);
        }
    }

    makeCategoryListForDropDown() {
        this.getAssetCategoryList().then(() => {
            if (this.domain.assetCategoryList) {
                this.categoryList = angular.copy(this.domain.assetCategoryList).map(item => ({
                    "id":   item.category,
                    "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
                }))
                    .sort((item1, item2) => item1.name < item2.name);
            } else {
                this.categoryList = [];
            }
        });
    }

    getAssetCategoryList() {
        if (!this.domain.assetCategoryList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            return this.consumableItemFormViewService.listAssetCategory(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.assetCategoryList = data.gtCategoryList ? data.gtCategoryList : [];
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
                this.consumableItemService.getMemoText(params).then(data => {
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

export default ConsumableItemFormViewController;