// LINT_TAG 8D995E59415D75CE48F4C2D6BA19C67AD7D63BC8E27407B09438042E8262E1AD
'use strict';
import $log from 'hlog';
import KeywordController from '../keyword.controller';

class KeywordFormViewController extends KeywordController {
    constructor( dataService, $state, $stateParams, $q, $scope,
        //For Base
        keywordDomain, keywordService, $timeout, messageDialogBoxService,

        keywordFormViewService) {
        super( 'keywordFormView', dataService, $state, $stateParams, $q, $scope,
            //For Base
            keywordDomain, keywordService, $timeout, messageDialogBoxService);

        //Default params
        this.scope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.domain = keywordDomain;

        this.keywordFormViewService = keywordFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;
        let accsessTypeObj = this.userData.menuAccessMap["DMfrmGKeyword649"];
        this.accessType = accsessTypeObj ? accsessTypeObj.accessType : "N";

        this.readOnly = this.accessType != 'E';

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        //Setup record
        this.record = {
            "keyword":           '',
            "businessUnit":      '',
            "appliesToDmViewer": false,
            "appliesToDm":       false
        };

        this.disabledState = {
            "keyword":           true,
            "businessUnit":      true,
            "appliesToDmViewer": true,
            "appliesToDm":       true
        };

        //BROWSE MODE
        if (this.domain.formMode != this.enums.FROM_MODE_NEW) {
            this.setFormBrowseMode();
        }
        $scope.$on('KEYWORD_RECORD_CHANGED', function (event, arg) {
            self.setFormBrowseMode();
        });

        //EDIT MODE/NEW MODE
        $scope.$on('KEYWORD_ACCEPT', function (event, arg) {
            self.saveChanges();
        });
        $scope.$on('KEYWORD_CANCEL', function (event, arg) {
            self.cancelEditChanges();
        });

        //NEW MODE
        if (this.domain.formMode == this.enums.FROM_MODE_NEW) {
            self.setFormNewMode();
        }
        $scope.$on('KEYWORD_ADD', function (event, arg) {
            self.setFormNewMode();
        });

        //DELETE MODE
        $scope.$on('KEYWORD_DELETED', function (event, arg) {
            self.setFormBrowseMode();
        });
    }

    checkBoxToggled() {
        this.valueChanged();
    }

    valueChanged() {
        if (this.domain.formMode == this.enums.FROM_MODE_BROWSE) {
            this.setFormEditMode();
        } else if (this.domain.formMode == this.enums.FROM_MODE_EDIT) {
            //Not doing anyting

        } else if (this.domain.formMode == this.enums.FROM_MODE_NEW) {
            //Not doing anyting
        }
    }

    setFormBrowseMode() {
        let record = angular.copy(this.domain.currentSelectedRecord);

        if (record == null) record = {};
        record.appliesToDmViewer =
            record.appliesToDmViewer == 'T' ? true : false;
        record.appliesToDm =
            record.appliesToDm == 'T' ? true : false;

        //Set enable/disable state
        this.disabledState.keyword = true;

        this.disabledState.appliesToDmViewer = this.readOnly
            || record == null || record == {}
            || this.domain.currentRecordIndex == -1
            || record.rstatus == 'I'
            || record.businessUnit != this.userData.businessUnit;

        this.disabledState.appliesToDm
            = this.disabledState.appliesToDmViewer;

        this.disabledState.businessUnit = true;

        this.timeout(() => {
            this.record = record;
            this.domain.setBrowseModeBtnState();
        }, 0);

        this.domain.formMode = this.enums.FROM_MODE_BROWSE;
    }

    setFormEditMode() {
        this.domain.setEditModeBtnState();
        this.domain.formMode = this.enums.FROM_MODE_EDIT;
        //@TODO: Disable Tabs
    }

    setFormNewMode() {
        //Set enable/disable state
        this.disabledState.keyword = false;
        this.disabledState.appliesToDmViewer = false;
        this.disabledState.appliesToDm = false;
        this.disabledState.businessUnit = true;

        //Update model
        this.timeout(() => {
            this.record = {
                "keyword":           '',
                "appliesToDm":       true,
                "businessUnit":      this.userData.businessUnit,
                "appliesToDmViewer": false
            };
        }, 0);
    }

    cancelEditChanges() {
        this.setFormBrowseMode();
    }

    saveChanges() {
        let saveParam = {
            "gkeyword":     this.record,
            "rStatus":      this.record.rstatus,
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.formMode == this.enums.FROM_MODE_NEW
        };
        saveParam.gkeyword.appliesToDmViewer =
            saveParam.gkeyword.appliesToDmViewer == true ? 'T' : 'F';

        saveParam.gkeyword.appliesToDm =
            saveParam.gkeyword.appliesToDm == true ? 'T' : 'F';

        if (this.domain.formMode == this.enums.FROM_MODE_EDIT
            && !this.validateEditedRecord()) {
            return;
        } else if (this.domain.formMode == this.enums.FROM_MODE_NEW
            && !this.validateNewRecord()) {
            return;
        }

        this.keywordFormViewService.saveOrUpdateRecord(saveParam)
            .then(data => {
                if (data.message) {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].KEYWORD);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(response => {
                            //@TODO Set Focus on code
                        });
                } else {
                    if (this.domain.formMode == this.enums.FROM_MODE_NEW) {
                        this.domain.recordInserted(data.gkeyword);
                    } else {
                        this.domain.recordUpdated(data.gkeyword);
                    }

                    //Browse State
                    this.domain.formMode == this.enums.FROM_MODE_BROWSE;
                    this.domain.setBrowseModeBtnState();
                    this.setFormBrowseMode();
                }
            });
    }

    validateEditedRecord() {
        return true;
    }

    validateNewRecord() {
        if (!this.record.keyword) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_KEYWORD_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    //@TODO Set focus on code
                });

            return false;
        }
        return true;
    }
}

export default KeywordFormViewController;
