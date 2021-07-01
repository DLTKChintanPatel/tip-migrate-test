// LINT_TAG 73334F79BC5E9FFA655AE5D5A3001D6C0F6B808CDAAFAD733B0D75C114002FBF
'use strict';
import $log from 'hlog';
import StandardTextController from '../standardText.controller';

class StandardTextFormViewController extends StandardTextController {
    constructor(standardTextFormViewService, dataService, $state, standardTextDomain, $stateParams, $q, $scope, $location, $timeout, standardTextService, messageDialogBoxService) {
        super("standardTextFormView", standardTextService, dataService, $state, standardTextDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.standardTextFormViewService = standardTextFormViewService;
        let self = this;
        this.loading = false;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewStandardTextRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('STANDARD_TEXT_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewStandardTextRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_STANDARD_TEXT_CHANGES', (event) => {
            this.saveData();
        });
    }

    initializeAttachmentBar() {
        this.standardTextAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.record.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.standardTextAttachmentSettings);
        this.domain.allAttachmentBarSettings = [ this.standardTextAttachmentSettings ];
    }

    saveStandardTextAttachment(attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    loadStandardTextComments() {
        if (this.record && !this.standardTextUpdated) {
            let standardTextCommentsRequestDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.record.standardTextMtsn,
                "businessUnit": this.record.businessUnit
            };
            if (standardTextCommentsRequestDto.mtsn != null && standardTextCommentsRequestDto.mtsn != 0) {
                this.standardTextFormViewService.getMemoText( standardTextCommentsRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.standardTextUpdated = false;
                        this.standardTextComments = data.memoHtml;
                        setTimeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                this.standardTextUpdated = false;
                this.standardTextComments = '';
            }
        }
    }

    getNewStandardTextRecord() {
        return {
            "businessUnit":                this.userData.businessUnit,
            "appliesToAmCriteriaValue":    false,
            "appliesToAmResultValue":      false,
            "appliesToChProductValue":     false,
            "appliesToChComplaintValue":   false,
            "appliesToChEvalValue":        false,
            "appliesToChCauseValue":       false,
            "appliesToChCloseValue":       false,
            "appliesToGtCriteriaValue":    false,
            "appliesToGtResultValue":      false,
            "appliesToSnTestInspValue":    false,
            "appliesToIpCriteriaValue":    false,
            "appliesToIpResultValue":      false,
            "appliesToIpFaiScopeValue":    false,
            "appliesToRiCriteriaValue":    false,
            "appliesToRiResultValue":      false,
            "appliesToCaDiscrepancyValue": false,
            "appliesToCaCauseValue":       false,
            "appliesToCaFollowupValue":    false,
            "standardTextComments":        ''
        };
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if (this.userData.menuAccessMap.MDfrmStandardText953 && this.userData.menuAccessMap.MDfrmStandardText953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record.RStatus != "I") {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
            this.standardTextUpdated = false;
            this.loadStandardTextComments();
            this.initializeAttachmentBar();
        }, 0);
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.shortDesc) {
            let warningMessage = this.vari[0].DESCRIPTION_CAN_NOT_BE_NULL ? this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'DESCRIPTION_CAN_NOT_BE_NULL';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }
        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        this.convertDataForServer(this.record);
        let params = {
            "standardText": {
                ...this.record,
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord,
            "textUpdated":  this.standardTextUpdated,
            "memoText":     this.standardTextComments
        };

        this.standardTextService.updateSaveStandardText(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.standardText) {
                this.domain.currentSelectedRecord = data.standardText;
                this.convertDataForUI(this.domain.currentSelectedRecord);
                let index = this.domain.originalGridData.findIndex(item => item.shortDesc == this.domain.currentSelectedRecord.shortDesc);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.shortDesc == this.domain.currentSelectedRecord.shortDesc);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
            }
        });
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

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
                    self.standardTextUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.standardTextComments',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default StandardTextFormViewController;
