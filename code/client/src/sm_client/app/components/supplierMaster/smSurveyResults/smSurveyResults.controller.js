// LINT_TAG ED46C0A56D947A1538ECB7166F1A513FBA862FF76FCA1E7EE18603EAF98A332B
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openSurveyApprovalFindForm } from '../../common/surveyApprovalFindForm/surveyApprovalFindForm.controller';

class SmSurveyResultsController extends SupplierMasterController {
    constructor(smSurveyResultsService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('smSurveyResults', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        this.messageDialogBoxService = messageDialogBoxService;
        this.stateParams = $stateParams;
        this.stateName = $state.current.name;
        this.location = $location;
        this.smSurveyResultsService = smSurveyResultsService;
        this.initUISortingOptions();
        if (!this.domain.accessMap.tsSurveyResults7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsSurveyResults7 == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        if (this.userData.restrictSupplier == null) {
            this.internalUser = true;
        } else {
            this.internalUser = false;
        }
        this.isSmViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);

        this.activate();
        this.loadSurveyResults();

        var self = this;
        $scope.$on('SITE_CODE_CHANGED', (event) => {
            $log.info("SMSurveyResults SITE_CODE_CHANGED");
            self.loadSurveyResults();
        });

        $scope.$on('SUPPLIER_CHANGED', (event) => {
            $log.info("SMSurveyResults SUPPLIER_CHANGED");
            if (self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmViewOnly = !self.userCanEdit;
                if (self.domain.rwChange) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            self.loadSurveyResults();
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            self.loadSurveyResults();
        });

        $scope.$on('tip:logout', () => {
            $log.info("smGeneral tip:logout");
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
    }

    activate() {
        super.activate();
        this.lookUp = {};
        this.smRecord = {};
        this.smSurveyResultsData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getSmPwadmin();
        this.initAttachmentBars();
        this.loadUILayout();
    }

    loadSurveyResults() {
        var curSite = this.domain.getCurrentSiteCode();
        var curSup = this.domain.getCurrentSupplierNumber();
        var curBU = this.domain.getSupplierBusinessUnit();
        $log.info(curSup + ":" + curBU + ":" + curSite);
        if (this.domain.smRecords.smResults) {
            $log.info("supplier:" + this.domain.smRecords.smResults.supplier);
            let vendorSurveyRequestDTO = {
                "businessUnit":             curBU,
                "siteCode":                 curSite,
                "supplierNumber":           curSup,
                "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
            };
            this.dataService.getSurveyRecord(vendorSurveyRequestDTO)
                .then(data => {
                    $log.info("loadSurveyResults: " + data);
                    if (data.data.message) {
                        if (data.data.message.indexOf("exception") >= 0) {
                            this.warningMessage = data.data.message;
                        } else {
                            this.warningMessage = this.vari[0][data.data.message];
                        }
                        if (data.data.message == "MANAGE_BY_SITE_ERR") {
                            this.performClickOk = this.navToAddressTab;
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.smRecord = data.data;
                        this.smRecord.isSmUpdating = "T";
                        this.smRecord.isSmCreating = "F";
                        this.smRecord.isCommentsRevised = "F";
                        this.smRecord.isAttachmentRevised = "F";
                        this.commentsAttachSettings.attachmentGrp = this.smRecord.attachmentGrp;
                        this.loadMemoText();
                        this.formatDateForScreen();
                        if (data.data.supplier == null) {
                            this.smRecord.isSmUpdating = "F";
                            this.smRecord.isSmCreating = "T";
                            this.emptySiteInfo();
                        }
                        if (this.isSmViewOnly) {
                            this.setScreenViewOnly();
                        }
                        this.updateViews();
                    }
                });
        } else {
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
            this.emptySiteInfo();
        }
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsSMDrawer = {
            "connectWith": '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };

        this.sortableOptionsCriticalView = {
            "connectWith": '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };

        this.sortableAuditResultsView = {
            "connectWith": '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.auditResultsView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };

        this.sortableOptionsSMDrawer = {
            "disabled": true
        };
        this.sortableOptionsCriticalView = {
            "disabled": true
        };
    }

    assingViewDataSources(criticalView, adminDrawerView, auditResultsView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(adminDrawerView);
        this.assignUILayoutDataSources(auditResultsView);
    }

    defaultUiFields() {
        this.adminDrawerView = [

        ];
        this.criticalView = [
            {
                "id":                "surveyLast",
                "elementType":       "date",
                "displayLabelID":    "DATE_LAST_SURVEYED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "surveyLast",
                "ngChangeEventName": "dataModified",
            },
            {
                "id":                      "surveyBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "SURVEY_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "maxlength":               80,
                "dataSourceName":          "smRecord",
                "bindValue":               "surveyBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownSurveyBy",
                "ngChangeEventName":       "dataModified",
            },
            {
                "id":                "appClass",
                "elementType":       "searchableinput",
                "displayLabelID":    "SURVEY_APPROVAL_CLASS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         10,
                "dataSourceName":    "smRecord",
                "bindValue":         "appClass",
                "ngChangeEventName": "dataModified",
                "ngClickEventName":  "openSurveyApprovalFind"
            },
            {
                "id":                "surveyNext",
                "elementType":       "date",
                "displayLabelID":    "DATE_SURVEY_DUE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "surveyNext",
                "ngChangeEventName": "dataModified",
            },
            {
                "id":                "sfollowDue",
                "elementType":       "date",
                "displayLabelID":    "DATE_FOLLOW_UP_DUE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "sfollowDue",
                "ngChangeEventName": "dataModified",
            },
            {
                "id":                "surveyType",
                "elementType":       "input",
                "displayLabelID":    "SURVEY_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         10,
                "dataSourceName":    "smRecord",
                "bindValue":         "surveyType",
                "ngChangeEventName": "dataModified",
            },
            {
                "id":                "sfollowDone",
                "elementType":       "date",
                "displayLabelID":    "DATE_FOLLOW_UP_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "sfollowDone",
                "ngChangeEventName": "dataModified",
            },
            {
                "id":                "surveyReq",
                "elementType":       "input",
                "displayLabelID":    "SURVEY_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         1,
                "dataSourceName":    "smRecord",
                "bindValue":         "surveyReq",
                "ngChangeEventName": "dataModified",
            },
            {
                "id":                "certificationFlag",
                "elementType":       "checkbox",
                "displayLabelID":    "CERTIFIED_SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "certificationFlag",
                "ngChangeEventName": "dataModified",
            },
            {
                "id":                      "comments",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "SM_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "smRecord",
                "bindValue":               "comments",
                "width":                   "col-md-12", //default is 'col-xs-12 col-sm-6 col-md-4'
                "attachmentSettingsName":  "commentsAttachSettings",
                "attachmentSaveEventName": "saveCommentsAttachments",
                "ngChangeEventName":       "updateCommentsText",
                "zoomMemoEventName":       "openZoomMemoForm",
            }

        ];

        this.auditResultsView = [
            {
                "id":                "amsn",
                "elementType":       "number",
                "displayLabelID":    "SEQUENCE_NUMBER",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "amsn",
                "ngChangeEventName": "dataModified",
            },
            {
                "id":                "pcntMaxWeighted",
                "elementType":       "input",
                "displayLabelID":    "PERCENT_MAX_WEIGHTED_SCORE",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "pcntMaxWeighted",
                "ngChangeEventName": "dataModified",
            },
            {
                "id":                "pcntPassed",
                "elementType":       "number",
                "displayLabelID":    "PERCENT_QUANTITY_PASSED",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "pcntPassed",
                "ngChangeEventName": "dataModified",
            },
        ];
    }

    dataModified() {
        this.domain.dataEdited = true;
    }

    initAttachmentBars() {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    saveData() {
        if (this.validateRequiredField()) {
            let smRecordParams = angular.copy(this.smRecord);
            this.formatDateForDB(smRecordParams);
            smRecordParams.siteCode = this.domain.getCurrentSiteCode();
            smRecordParams.supplier = this.domain.getCurrentSupplierNumber();
            smRecordParams.businessUnit = this.domain.getSupplierBusinessUnit();
            this.smSurveyResultsService.saveSmSurveyResults(smRecordParams)
                .then(data => {
                    $log.info('survey Received: ', data);
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        //this.smRecord = this.smAddressData.smResults = angular.copy(data.smRecord);
                        //this.formatDate();
                        this.eraseRedBorders();
                        this.assingViewDataSources(this.criticalView, this.adminDrawerView);
                        this.domain.dataEdited = false;
                    }
                    this.smRecord.isCommentsRevised = "F";
                    this.smRecord.isAttachmentRevised = "F";
                });
        } else {
            this.drawRedBorders();
        }
    }

    /**Validate required fields */
    validateRequiredField() {
        let isValid = true;
        if (!this.domain.currentSiteCode) {
            isValid = false;
        }
        if (this.lookUpUIElementById["certificationFlag"].isRequired && !this.smRecord.certificationFlag) {
            isValid = false;
        }
        if (!this.smRecord.skipLotUseSupplier) {
            isValid = false;
        }
        if (!isValid) {
            if (!this.domain.currentSiteCode) {
                this.warningMessage = this.vari[0]['PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING'];
            } else {
                this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS'];
            }
            angular.element('#warningMess').modal('show');
        }
        $log.info("validateRequired: " + isValid);

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders() {
        if (this.lookUpUIElementById["certificationFlag"].isRequired && !this.smRecord.certificationFlag) {
            this.lookUpUIElementById["certificationFlag"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["certificationFlag"].drawRedBorder = false;
        }
    }

    /**Draw red borders around required fields. */
    eraseRedBorders() {
        this.lookUpUIElementById["certificationFlag"].drawRedBorder = false;
    }

    /** Load default UI layout. Layout saving feature is not available for this screen */
    loadUILayout() {
        this.defaultUiFields();
        this.assingViewDataSources(this.criticalView, this.adminDrawerView, this.auditResultsView);
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView, this.auditResultsView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        if (this.isSmViewOnly) {
            this.setScreenViewOnly();
        }
        this.applyMenuItemAccess();
        $('#comments').attr('contenteditable', !this.lookUpUIElementById["comments"].isReadOnly);
    }

    updateViews() {
        $log.info('updateViews');
        this.assingViewDataSources(this.criticalView, this.adminDrawerView, this.auditResultsView);
    }

    emptySiteInfo() {
        // SurveyResultsTab
        this.smRecord.supplier = '';
        this.smRecord.siteCode = '';
        this.smRecord.businessUnit = '';
        this.smRecord.GVendorSurveyPk = 0;
        this.smRecord.surveyLast = null;
        this.smRecord.surveyNext = null;
        this.smRecord.surveyType = '';
        this.smRecord.surveyReq = '';
        this.smRecord.surveyBy = '';
        this.smRecord.sfollowDue = null;
        this.smRecord.sfollowDone = null;
        this.smRecord.appClass = '';
        this.smRecord.certificationFlag = 'F';
        this.smRecord.amsn = 0;
        this.smRecord.pcntMaxWeighted = 0;
        this.smRecord.pcntPassed = 0;
        this.smRecord.surveyMtsn = 0;
        this.smRecord.attachmentGrp = 0;
        this.smRecord.skipLotUseSupplier = 'F';
        this.smRecord.isCommentsRevised = 'F';
    }

    setDefaultValues() {
        this.smRecord.certificationFlag = 'F';
        this.smRecord.attachmentGrp = 0;
        this.smRecord.skipLotUseSupplier = 'F';

        let srConfigurationReRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "srCategory":   'DEFAULT'
        };
        this.dataService.getSrConfigurationDetails(srConfigurationReRequestDTO)
            .then(data => {
                this.smRecord.defaultInternalContact1 = data.data.defaultInternalContact1;
                this.smRecord.defaultInternalContact2 = data.data.defaultInternalContact2;
            });
        this.setHeaderInfo(this.smRecord);
    }

    clearFields() {
        this.emptySiteInfo();
        this.setDefaultValues();
        this.smRecord.isSmUpdating = "F";
        this.smRecord.isSmCreating = "T";
        this.smRecord.isCommentsRevised = "F";
    }

    loadMemoText() {
        let userData = this.dataService.getUser().getUserData();
        let memoRequestDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         this.smRecord.surveyMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.dataService.getMemo(memoRequestDto)
                .then(data => {
                    this.smRecord.comments = data.data.text;
                    $log.info("memo:" + data.data.text);
                });
        } else {
            this.smRecord.comments = '';
        }
    }

    saveCommentsAttachments(attachmentGrp) {
        this.smRecord.attachmentGrp = attachmentGrp;
        this.smRecord.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCommentsText() {
        console.log("updateCommentsText");
        this.smRecord.isCommentsRevised = "T";
        this.dataModified();
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDateForDB(smRecordParams) {
        smRecordParams.surveyLast = smRecordParams.surveyLast ? this.dateToFrmtDate(smRecordParams.surveyLast) : null;
        smRecordParams.surveyNext = smRecordParams.surveyNext ? this.dateToFrmtDate(smRecordParams.surveyNext) : null;
        smRecordParams.sfollowDue = smRecordParams.sfollowDue ? this.dateToFrmtDate(smRecordParams.sfollowDue) : null;
        smRecordParams.sfollowDone = smRecordParams.sfollowDone ? this.dateToFrmtDate(smRecordParams.sfollowDone) : null;
    }

    formatDateForScreen() {
        this.smRecord.surveyLast = this.smRecord.surveyLast ? this.frmtDateToDate(this.smRecord.surveyLast) : null;
        this.smRecord.surveyNext = this.smRecord.surveyNext ? this.frmtDateToDate(this.smRecord.surveyNext) : null;
        this.smRecord.sfollowDue = this.smRecord.sfollowDue ? this.frmtDateToDate(this.smRecord.sfollowDue) : null;
        this.smRecord.sfollowDone = this.smRecord.sfollowDone ? this.frmtDateToDate(this.smRecord.sfollowDone) : null;
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly() {
        this.isSmViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this, this.vari[0].COMMENTS);
    }

    drilldownSurveyBy() {
        this.viewInfoDrilldown(this.smRecord.surveyBy, this.vari[0].SURVEY_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    openSurveyApprovalFind() {
        angular.element("#surveyApprovalQuery").modal("show");
        openSurveyApprovalFindForm(this);
    }

    surveyApprovalFindFormGridClickOK(row) {
        this.smRecord.appClass = row.appClass;
        this.dataModified();
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (this.domain.dataEdited) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.dataEdited = false;
                                        this.domain.isCreating = false;
                                        this.cancelClick();
                                        this.$state.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
export default SmSurveyResultsController;
