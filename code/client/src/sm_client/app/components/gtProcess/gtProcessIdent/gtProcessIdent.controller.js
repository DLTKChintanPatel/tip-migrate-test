// LINT_TAG 3ADC8E902DFA49CA0F0D8976B6C23496EABDFFE3CA45DC515549145A5375D133
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class GtProcessIdentController extends GtProcessController {
    constructor ( gtProcessIdentService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, notificationService) {
        super("gtProcessIdent", dataService, gtprocessdomain, gtProcessIdentService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        this.gtProcessIdentService = gtProcessIdentService;

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "processIdent tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                ``;
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.$state = $state;

        let self = this;
        self.initAttachmentBars();
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.gtProcessIdent = angular.copy(self.domain.gtProcessOrig);
            self.updateViews(self);
        });

        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.domain.gtProcessIdent);
        } );

        $scope.$on( 'GT_PROCESS_CHANGED', function () {
            self.$state.go(self.$state.current, {}, { "reload": self.$state.current });
        } );

        this.sro = true;

        self.domain.gtProcessIdent = {};
        if (self.domain.gtSelectRow) {
            if (self.domain.gtCalRecord) {
                self.domain.gtProcessIdent = angular.copy(self.domain.gtCalRecord);
            } else {
                self.domain.gtProcessIdent.toolNum = self.domain.gtSelectRow.toolNum;
                self.domain.gtProcessIdent.businessUnit = self.domain.gtSelectRow.businessUnit;
                self.domain.gtProcessIdent.calDueDate = self.domain.gtSelectRow.calDueDate;
            }
            self.domain.gtProcessIdent.priority = self.domain.gtSelectRow.priority;
            self.domain.gtProcessIdent.toolCriticalityCode = self.domain.gtSelectRow.toolCriticalityCode;
            self.domain.gtProcessIdent.gtStatusCode = self.domain.gtSelectRow.gtStatusCode;
            self.domain.gtProcessIdent.owningDepartment = self.domain.gtSelectRow.owningDepartment;
            self.domain.gtProcessIdent.modelNum = self.domain.gtSelectRow.modelNum;
            self.domain.gtProcessIdent.toolFamily = self.domain.gtSelectRow.toolFamily;
            self.domain.gtProcessIdent.custodian = self.domain.gtSelectRow.custodian;
            self.domain.gtProcessIdent.calStatus = self.domain.gtSelectRow.calStatus;
            self.domain.gtProcessIdent.commRefNum = self.domain.gtSelectRow.commRefNum;
            self.domain.gtProcessIdent.locationCode = self.domain.gtSelectRow.locationCode;
            self.domain.gtProcessIdent.category = self.domain.gtSelectRow.category;
            self.domain.gtProcessIdent.location = self.domain.gtSelectRow.location;
            self.domain.gtProcessIdent.toolNumDesc = self.domain.gtSelectRow.toolNumDesc;
            if (self.domain.gtProcessIdent.gtsn
                && (self.domain.gtSelectRow.inspStatus != 'C'
                || (self.domain.gtSelectRow.inspStatus == 'C' && self.userData.gtData.gtPwadmin.allowEditClosedPm == 'T'))) {
                this.sro = false;
            }
        }

        self.defaultUiFields();

        self.updateViews(self);
    }

    initAttachmentBars () {
        this.commentAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.commentAttachSettings );
    }

    assignViewDataSources(criticalView, commentsView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(commentsView);
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id":                      "gtsn",
                "elementType":             "input",
                "displayLabelID":          "SEQUENCE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "gtsn",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"

            },
            {
                "id":                      "toolNum",
                "elementType":             "input",
                "displayLabelID":          "ASSET_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "toolNum",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ASSET_NUMBER"

            },
            {
                "id":                      "toolNumDesc",
                "elementType":             "input",
                "displayLabelID":          "DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "toolNumDesc",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"

            },
            {
                "id":                      "category",
                "elementType":             "input",
                "displayLabelID":          "CATEGORY_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "category",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CATEGORY_CODE"

            },
            {
                "id":                      "location",
                "elementType":             "input",
                "displayLabelID":          "STOCK_ROOM_LOCATION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "maxlength":               '255',
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "location",
                "ngChangeEventName":       "dataModified",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "STOCK_ROOM_LOCATION"
            },
            {
                "id":                      "locationCode",
                "elementType":             "input",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "locationCode",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "calDueDate",
                "elementType":             "date",
                "displayLabelID":          "CALIBRATION_DUE_DATE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "calDueDate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DUE"
            },
            {
                "id":                      "commRefNum",
                "elementType":             "input",
                "displayLabelID":          "PROCEDURE_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "commRefNum",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROCEDURE_CODE"
            },
            {
                "id":                      "custodian",
                "elementType":             "input",
                "displayLabelID":          "CUSTODIAN",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "custodian",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTODIAN"

            },
            {
                "id":                      "toolFamily",
                "elementType":             "input",
                "displayLabelID":          "TOOL_FAMILY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "toolFamily",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TOOL_FAMILY"
            },
            {
                "id":                      "modelNum",
                "elementType":             "input",
                "displayLabelID":          "MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "modelNum",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MODEL_NUMBER"
            },
            {
                "id":                      "owningDepartment",
                "elementType":             "input",
                "displayLabelID":          "OWNING_DEPARTMENT",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "owningDepartment",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "OWNING_DEPARTMENT"
            },
            {
                "id":                      "temperature",
                "elementType":             "number",
                "displayLabelID":          "TEMPERATURE",
                "isVisible":               true,
                "isReadOnly":              this.sro || this.domain.viewOnlyUser,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "temperature",
                "ngChangeEventName":       "updateIdenti",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TEMPERATURE"
            },
            {
                "id":                      "humidity",
                "elementType":             "number",
                "displayLabelID":          "HUMIDITY",
                "isVisible":               true,
                "isReadOnly":              this.sro || this.domain.viewOnlyUser,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "ngChangeEventName":       "updateIdenti",
                "bindValue":               "humidity",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "HUMIDITY"
            },
            {
                "id":                      "gtStatusCode",
                "elementType":             "input",
                "displayLabelID":          "TOOL_STATUS",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "gtStatusCode",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ASSET_STATUS"
            },
            {
                "id":                      "toolCriticalityCode",
                "elementType":             "input",
                "displayLabelID":          "TOOL_CRITICALITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "toolCriticalityCode",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CRITICALITY_CODE"
            },
            {
                "id":                      "priority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "priority",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY"
            },
        ];

        this.commentsView = [
            {
                "id":                      "commentText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "width":                   "col-xs-6 col-sm-6 col-md-6",
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "commentText",
                "attachmentSettingsName":  "commentAttachSettings",
                "attachmentSaveEventName": "saveCommentAttachments",
                // "ngChangeEventName":       "updateCommentText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ];
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    loadCommentData() {
        if ( this.domain.gtProcessIdent && this.domain.gtSelectRow && this.domain.gtSelectRow.gtMasterMtsn > 0 && this.domain.gtSelectRow.gtMasterMtsn != this.domain.gtProcessIdent.gtMasterMtsnLoaded ) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         this.domain.gtSelectRow.gtMasterMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        this.domain.gtProcessIdent.commentText = data.data.text;
                        this.domain.gtProcessIdent.gtMasterMtsnLoaded = angular.copy(memoRequestDto.mtsn);
                    });
            } else {
                this.domain.gtProcessIdent.commentText = "";
            }
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(self) {
        self.domain.gtProcessIdent.calDueDate = self.frmtDateToDate(self.domain.gtProcessIdent.calDueDate);
    }

    saveData() {
        if (this.validateRequiredFields()) {
            this.saveGtProcessDataToDb();
        }
    }

    updateIdenti() {
        this.domain.recordEdited = true;
        //Lock the record
        if (this.domain.gtProcessIdent.gtsn && this.domain.lockedSn != this.domain.gtProcessIdent.gtsn) {
            super.lockRecord(this.domain.gtProcessIdent.gtsn);
        }
    }

    validateRequiredFields() {
        return true;
    }

    updateViews(self) {
        $log.info('updateViews');
        self.dataLoading = true;
        this.domain.recordEdited = false;
        self.formatDate(self);
        self.loadCommentData();
        self.domain.gtProcessOrig = angular.copy(self.domain.gtProcessIdent);
        self.assignViewDataSources(self.criticalView, self.commentsView);
        let combinedArrayOfAllSection = [ self.criticalView, self.commentsView ];
        self.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        self.commentAttachSettings.attachmentGrp = self.domain.gtProcessIdent.attachmentGrp;
        this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        $("#commentText").attr('contenteditable', false);
        setTimeout(function () {
            self.dataLoading = false;
            $("#commentText").attr('contenteditable', false);
        }, 250);

        if (this.domain.gtProcessIdent && this.domain.gtProcessIdent.gtsn > 0) {
            if (!this.sro) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.gtProcessIdent.gtsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            angular.element('#warningMessCaIdent').modal('show');
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            //Only two fields are editable in screen
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                angular.element('#warningMessCaIdent').modal('show');
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.gtProcessIdent);
                        }
                    }
                });
            }
        }
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.commentsView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // let goingToState = super.getGoingToState();
                $log.info("goingtostate=", super.getGoingToState());
                // this.saveData();
                if (this.domain.gtProcessIdent && this.domain.gtProcessIdent.gtsn > 0) {
                    super.unlockRecord(this.domain.gtProcessIdent.gtsn);
                }
                this.domain.lockedByOther = false;
                this.notificationService.unsubscribe("GT" + this.domain.gtProcessIdent.gtsn + this.userData.businessUnit, this);
                if (!super.getGoingToState().includes("app.gtprocess")) {
                    this.clearStatusList();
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
                super.cleanup();
                if (this.domain.gtProcessIdent && this.domain.gtProcessIdent.gtsn > 0) {
                    super.unlockRecord(this.domain.gtProcessIdent.gtsn);
                    this.notificationService.unsubscribe("GT" + this.domain.gtProcessIdent.gtsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [ this.criticalView, this.commentsView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }
}

export default GtProcessIdentController;

