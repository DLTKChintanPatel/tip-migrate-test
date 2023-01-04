// LINT_TAG 8A0479F391CAF90D704F00420AB3C112EBFA9CFBC7D30ED45D062AD6569D7856
'use strict';
import $log from 'hlog';
import EndUsePartModelController from '../endUsePartModel.controller';
import moment from 'moment';
import lodash from 'lodash';

class EndUsePartModelFormViewController extends EndUsePartModelController {
    constructor(endUsePartModelFormViewService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $location, $timeout, endUsePartModelService, messageDialogBoxService) {
        super("endUsePartModelFormView", endUsePartModelService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.endUsePartModelFormViewService = endUsePartModelFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.endUsePartModelService = endUsePartModelService;
        this.timeout = $timeout;
        this.record = {};

        let newEndUsePartModelRecord = {
            "businessUnit": this.userData.businessUnit,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.commentEdited = false;
            this.changeRecordTo(newEndUsePartModelRecord);
            this.setMemoAndAttachment();
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.setMemoAndAttachment();
        }
        let self = this;

        $scope.$on('END_USE_PART_MODEL_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
            self.setMemoAndAttachment();
        });

        $scope.$on('CANCEL_END_USE_PART_MODEL_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
            self.setMemoAndAttachment();
        });

        $scope.$on('CREATE_END_USE_PART_MODEL_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.commentEdited = false;
            self.changeRecordTo(newEndUsePartModelRecord);
            self.setMemoAndAttachment();
        } );

        $scope.$on('DELETE_END_USE_PART_MODEL_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
            self.setMemoAndAttachment();
        } );

        $scope.$on('SAVE_END_USE_PART_MODEL_CHANGES', (event) => {
            self.saveData();
        });
    }

    setMemoAndAttachment() {
        this.getCommentsMemoText();
        this.getAttachmentSettings();
    }

    getAttachmentSettings() {
        this.commentsAttachSettings = {
            "isViewOnly":          this.isFieldReadOnly(),
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        lodash.get(this.record, 'businessUnit', ''),
            "attachmentGrp":       lodash.get(this.record, 'attachmentGrp', 0),
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.commentsAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.commentsAttachSettings ];
    }

    commentsAttachmentSaveEvent(grp) {
        this.record.attachmentGrp = grp;
        this.valueChanged();
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (this.domain.newRecord == false &&
                (this.objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.rstatus != 'A' ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    displayedStringForDateRevised() {
        if (lodash.get(this.record, 'dateRevised', null)) {
            return moment(this.record.dateRevised, 'MM/DD/YYYY HH:mm:ss').format('MM/DD/YYYY hh:mm:ss a');
        }
        return null;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    if (!self.memoLoading) {
                        self.commentsUpdated();
                    }
                }
            });
        };
        editorConfig.readOnly = 'vm.isFieldReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.commentsText',
            "readOnly": 'vm.isFieldReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    setCommentsElement(memoHtml) {
        this.commentsText = memoHtml;
        this.timeout(()=>{
            this.memoLoading = false;
        }, 300);
    }

    commentsUpdated() {
        this.commentEdited = true;
        this.valueChanged();
    }

    getCommentsMemoText() {
        let memoTextRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         lodash.get(this.record, 'modelNumberMtsn', 0),
            "businessUnit": lodash.get(this.record, 'businessUnit', '')
        };
        this.memoLoading = true;
        if (memoTextRequestDTO.mtsn != null && memoTextRequestDTO.mtsn != 0) {
            this.endUsePartModelFormViewService.getMemoText(memoTextRequestDTO).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.setCommentsElement(data.memoHtml);
                }
            });
        } else {
            this.setCommentsElement('');
        }
    }

    changeRecordTo(record) {
        this.record = angular.copy(record);
    }

    valueChanged() {
        super.recordIsEdited();
    }

    validationCheck() {
        if (this.isNullOrEmpty(this.record.modelNumber)) {
            this.showWarningMessage('PLEASE_ENTER_A_END_USE_PART_MODEL_BEFORE_CONTINUING');
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "endUsePartModel": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus,
            },
            "isNew":          this.domain.newRecord,
            "businessUnit":   this.userData.businessUnit,
            "commentEdited":  this.commentEdited,
            "commentText":    this.commentEdited ? this.commentsText : '',
            "isReactivating": false
        };

        this.endUsePartModelService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].END_USE_PART_MODEL);
                this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                angular.element('#warningEndUsePartModelForm').modal('show');
            } else if (data.endUsePartModel) {
                let clonedRecord = angular.copy(data.endUsePartModel);
                if (!params.isNew) {
                    let endUsePartModel = angular.copy(data.endUsePartModel);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = endUsePartModel;
                    }
                    if (angular.equals(this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex] = endUsePartModel;
                    }
                    this.domain.currentSelectedRecord = endUsePartModel;
                    this.record = data.endUsePartModel;
                } else {
                    this.record = data.endUsePartModel;
                    this.domain.originalGridData.push(clonedRecord);
                    this.domain.currentEndUsePartModelGridResults.push(clonedRecord);
                    this.domain.currentRecordIndex = this.domain.currentEndUsePartModelGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex];
                }
                this.timeout(() => {
                    this.commentEdited = false;
                    this.clearDomainFlags();
                    this.setMemoAndAttachment();
                }, 0);
            }
        });
    }

    warningModalClickOK() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = null;
        }
    }
}

export default EndUsePartModelFormViewController;
