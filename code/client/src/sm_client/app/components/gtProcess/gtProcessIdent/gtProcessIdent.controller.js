// LINT_TAG 4BAFBBEA5BCE43D3408509D4DC84BC7C8F1F6150817A416F4A675B64EB041878
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class GtProcessIdentController extends GtProcessController {
    constructor ( gtProcessIdentService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout) {
        super("gtProcessIdent", dataService, gtprocessdomain, gtProcessIdentService, $state, $stateParams, $q, $scope, $timeout);

        this.gtProcessIdentService = gtProcessIdentService;
        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "processIdent tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {``
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        let self = this;
        self.initAttachmentBars();
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.gtProcess = angular.copy(self.domain.gtProcessOrig);
            self.updateViews(self);
        });

        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.domain.gtProcess);
        } );

        self.domain.gtProcess = {};
        if(self.domain.selectedGtProcessData){
            self.domain.gtProcess = angular.copy(self.domain.selectedGtProcessData);
        }
        
        self.updateViews(self);
        self.assignViewDataSources(self.criticalView, self.commentsView);
        self.defaultUiFields();
    }

    initAttachmentBars () {
        this.commentAttachSettings = {
            "isViewOnly":          false,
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
                "id": "gtsn",
                "elementType": "input",
                "displayLabelID": "SEQUENCE_NUMBER",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "gtsn",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "toolNum",
                "elementType": "input",
                "displayLabelID": "TOOL_NUMBER",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "toolNum",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "toolNumDesc",
                "elementType": "input",
                "displayLabelID": "DESCRIPTION",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "toolNumDesc",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "category",
                "elementType": "input",
                "displayLabelID": "CATEGORY_CODE",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "category",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "location",
                "elementType": "input",
                "displayLabelID": "STOCK_ROOM_LOCATION",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "maxlength": '255',
                "dataSourceName": "domain.gtProcess",
                "bindValue": "location",
                "ngChangeEventName": "dataModified",
                "zoomMemoEventName": "openZoomMemoForm",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "locationCode",
                "elementType": "input",
                "displayLabelID": "LOCATION_CODE",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "locationCode",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "calDueDate",
                "elementType": "date",
                "displayLabelID": "CALIBRATION_DUE_DATE",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "calDueDate",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "calStatus",
                "elementType": "input",
                "displayLabelID": "PROCEDURE_CODE",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "calStatus",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "custodian",
                "elementType": "input",
                "displayLabelID": "CUSTODIAN",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "custodian",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "toolFamily",
                "elementType": "input",
                "displayLabelID": "TOOL_FAMILY",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "toolFamily",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "modelNum",
                "elementType": "input",
                "displayLabelID": "MODEL_NUMBER",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "modelNum",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "owningDepartment",
                "elementType": "input",
                "displayLabelID": "OWNING_DEPARTMENT",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "owningDepartment",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "temperature",
                "elementType": "input",
                "displayLabelID": "TEMPERATURE",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "temperature",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "humidity",
                "elementType": "input",
                "displayLabelID": "HUMIDITY",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "humidity",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "gtStatusCode",
                "elementType": "input",
                "displayLabelID": "TOOL_STATUS",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "gtStatusCode",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "toolCriticalityCode",
                "elementType": "input",
                "displayLabelID": "TOOL_CRITICALITY_CODE",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "toolCriticalityCode",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "priority",
                "elementType": "input",
                "displayLabelID": "PRIORITY",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.gtProcess",
                "bindValue": "priority",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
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
                "dataSourceName":          "domain.gtProcess",
                "bindValue":               "commentText",
                "attachmentSettingsName":  "commentAttachSettings",
                "attachmentSaveEventName": "saveCommentAttachments",
                "ngChangeEventName":       "updateCommentText",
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

    
    loadCommentData() {
        if ( this.domain.gtProcess && this.domain.gtProcess.gtMasterMtsn > 0 && this.domain.gtProcess.gtMasterMtsn != this.domain.gtProcess.gtMasterMtsnLoaded ) {
            let memoRequestDto = {
                "moduleType": "GT",
                "rStatus": "A",
                "mtsn": this.domain.gtProcess.gtMasterMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        this.domain.gtProcess.commentText = data.data.text;
                        this.domain.gtProcess.gtMasterMtsnLoaded = angular.copy(memoRequestDto.mtsn);
                    });
            } else {
                this.domain.gtProcess.commentText = "";
            }
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(self) {
        self.domain.gtProcess.calDueDate = self.frmtDateToDate(self.domain.gtProcess.calDueDate);
    }

    saveData() {
        if (this.validateRequiredFields()) {
            this.saveGtProcessDataToDb();
        }
    }

    validateRequiredFields() {
        return true;
    }

    updateViews(self) {
        $log.info('updateViews');
        self.dataLoading = true;
        self.formatDate(self);
        self.loadCommentData();
        self.domain.gtProcessOrig = angular.copy(self.domain.gtProcess);
        self.assignViewDataSources(self.criticalView, self.commentsView);
        self.commentAttachSettings.attachmentGrp = self.domain.gtProcess.attachmentGrp;
        setTimeout(function () {
            self.dataLoading = false;
        }, 250);
    }

}

export default GtProcessIdentController;

