// LINT_TAG 27E2D47CE004A4243751154D1D6717665D6CD43427E5FD26DEFAEFACE8AA398D
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class GtProcessIdentController extends GtProcessController {
    constructor ( gtProcessIdentService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("gtProcessIdent", dataService, gtprocessdomain, gtProcessIdentService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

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
        if (self.domain.gtProcessIdent.gtsn) {
            this.sro = false;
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
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false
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
                "isValidationIconVisible": false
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
                "isValidationIconVisible": false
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
                "isValidationIconVisible": false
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
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false

            },
            {
                "id":                      "temperature",
                "elementType":             "number",
                "displayLabelID":          "TEMPERATURE",
                "isVisible":               true,
                "isReadOnly":              this.sro,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "bindValue":               "temperature",
                "ngChangeEventName":       "updateIdenti",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false

            },
            {
                "id":                      "humidity",
                "elementType":             "number",
                "displayLabelID":          "HUMIDITY",
                "isVisible":               true,
                "isReadOnly":              this.sro,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.gtProcessIdent",
                "ngChangeEventName":       "updateIdenti",
                "bindValue":               "humidity",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false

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
                "isValidationIconVisible": false
            }
        ];
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    loadCommentData() {
        if ( this.domain.gtProcessIdent && this.domain.gtSelectRow.gtMasterMtsn > 0 && this.domain.gtSelectRow.gtMasterMtsn != this.domain.gtProcessIdent.gtMasterMtsnLoaded ) {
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
        self.commentAttachSettings.attachmentGrp = self.domain.gtProcessIdent.attachmentGrp;
        $("#commentText").attr('contenteditable', false);
        setTimeout(function () {
            self.dataLoading = false;
            $("#commentText").attr('contenteditable', false);
        }, 250);
    }
}

export default GtProcessIdentController;

