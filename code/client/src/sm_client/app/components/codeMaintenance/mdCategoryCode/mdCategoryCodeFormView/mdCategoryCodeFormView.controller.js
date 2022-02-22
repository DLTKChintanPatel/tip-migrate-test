// LINT_TAG CECA877B25E79F03EF198806853CF7ED2EAA73D89A42716D46F41AFE3F6C924E
'use strict';

import $log from 'hlog';
import MDCategoryCodeController from './../mdCategoryCode.controller';

class MDCategoryCodeFormViewController extends MDCategoryCodeController {
    constructor(mdCategoryCodeFormViewService, dataService, $state, mdCategoryCodeDomain, $stateParams, $q, $scope, $timeout, mdCategoryCodeService, messageDialogBoxService) {
        super('mdCategoryCodeFormView', dataService, mdCategoryCodeDomain, mdCategoryCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.mdCategoryCodeFormViewService = mdCategoryCodeFormViewService;

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;
        $scope.$on('LANGUAGE_READY', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('RECORD_CHANGED', function(event, arg) {
            self.loadData();
            self.setUserAccess();
        });

        $scope.$on('SAVE_DATA', function(event, arg) {
            if (!self.segmentRecord.category || self.segmentRecord.category === '') {
                self.messageDialogBoxService.show(self.getVariMessage("PLEASE_ENTER_CATEGORY"), self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.saveFormData();
            }
        });

        $scope.$on('CANCEL_DATA', function(event, arg) {
            self.cancelChanges();
        });

        $scope.$on('CREATE_RECORD', function(event, arg) {
            self.initNew();
        });

        this.loadData();
        this.setUserAccess();

        if (this.domain.isNew) {
            this.initNew();
        }
    }

    setUserAccess() {
        this.viewOnly = false;
        if (this.segmentRecord && !this.isNullOrEmpty(this.segmentRecord.category)) {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.domain.screenIsViewOnly ? true : false;
            this.viewOnly = this.segmentRecord.rstatus == 'I' | this.domain.screenIsViewOnly;
        } else {
            this.domain.deleteDisable = true;
            if (this.domain.isNew) {
                this.domain.createNewDisable = true;
            } else {
                this.domain.createNewDisable = this.domain.active && !this.domain.screenIsViewOnly ? false : true;
                this.viewOnly = true;
            }
        }
    }

    loadData() {
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedRecord);
            this.convertStringtoBoolean(this.segmentRecord, this.domain.booleanFields);
        } else {
            this.segmentRecord = null;
        }
        this.domain.saveDataDisable = true;
        this.dataChanged = false;
    }

    convertStringtoBoolean(record, booleanFields) {
        booleanFields.forEach(dataField => {
            record[dataField] = record[dataField] == "T";
        });
    }

    initNew() {
        this.segmentRecord = {};
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.RStatus = "A";
        this.segmentRecord.revisedBy = this.userData.loginId;
        this.segmentRecord.appliesToCa = false;
        this.segmentRecord.appliesToApq = false;
        this.segmentRecord.appliesToFme = false;
        this.segmentRecord.appliesToRsk = false;
        this.segmentRecord.appliesToCm = false;
        this.segmentRecord.appliesToSfe = false;
        this.setAppliesToCheckBox();
        this.domain.isNew = true;
        this.domain.saveDataDisable = false;
        this.setUserAccess();
    }

    saveFormData() {
        if (this.isNullOrEmpty(this.segmentRecord.category)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_CATEGORY_CODE"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.segmentRecord.dateRevised = this.dateToFrmtDateDetailedWithoutAmPm(this.segmentRecord.dateRevised);
            this.updateRecord(this.segmentRecord, "A");
        }
    }

    dataModified() {
        this.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
    }

    cancelChanges() {
        if (this.domain.isNew) {
            this.domain.isNew = false;
        }
        this.loadData();
        this.setUserAccess();
        this.dataChanged = false;
        this.domain.saveDataDisable = true;
    }

    setAppliesToCheckBox() {
        switch (this.domain.module) {
            case "CA":
                this.segmentRecord.appliesToCa = true;
                break;
            case "APQ":
                this.segmentRecord.appliesToApq  = true;
                break;
            case "FME":
                this.segmentRecord.appliesToFme  = true;
                break;
            case "RSK":
                this.segmentRecord.appliesToRsk  = true;
                break;
            case "CM":
                this.segmentRecord.appliesToCm  = true;
                break;
            case "SFE":
                this.segmentRecord.appliesToSfe = true;
                break;
        }
    }

    cleanup(eventType, event) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( !this.domain.saveDataDisable ) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default MDCategoryCodeFormViewController;
