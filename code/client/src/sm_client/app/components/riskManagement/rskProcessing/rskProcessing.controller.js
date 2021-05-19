// LINT_TAG 543E3C633F0A9ABF5AEC48D775B81563BFCABD4E8F243F85247E5ED8569D08F2

'use strict';
import $log from 'hlog';
import RiskManagementController from '../riskManagement.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';


class rskProcessingController extends RiskManagementController {
    constructor ( rskProcessingService, dataService, $state, $stateParams, $q, $scope, $location, $timeout, rskTypeDomain, messageDialogBoxService, $compile, notificationService ) {
        super( 'rskProcessing', dataService,  rskProcessingService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile, notificationService );
        this.stateName = $state.current.name;
        this.rskProcessingService = rskProcessingService;
        this.lookUp = {};
        this.rskData = this.domain.getRskData();
        this.rskPwadmin = this.domain.getRskPwadmin();
        this.rskRecord = this.rskData.rskResults;
        this.userData = this.dataService.getUser().getUserData();
        this.standardTextGridContainer = 'standardTextGridContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.scope = {};
        this.location = $location;
        this.scope = {};
        this.rskLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';

        this.domain.sName = $state.current.name;

        this.isFromCaUIConfig = false;
        this.setIsStatusViewOnly( false );
        this.rsknEditThisStatus = false;
        this.defaultContacts = [];
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }

        this.rskType = this.rskData.rskTypes ? this.rskData.rskTypes : this.domain.getRskType();

        if (this.$state.current.name.includes('rsktypeuiconfig')) {
            this.isFromCaUIConfig = true;
            this.domain.clear();
            this.rskTypeDomain = rskTypeDomain;
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord);
            this.rskType = this.domain.getRskType();

            $scope.$on('CANCEL_RSK_TYPE_CHANGES', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });

            $scope.$on('RSK_TYPE_RECORD_CHANGED_CHILD', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });
        }

        let self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info( "rskProcessing tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'RSK_RECORD_CHANGED', function () {
            self.domain.clearMemoText();
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            // self.activate();
        } );
        $scope.$on( 'RSK_RECORD_SAVE', function () {
            self.saveData();
        } );
        $scope.$on( 'RSK_RECORD_PROCESS', function (event, opt) {
            if (opt && opt.assignTo) {
                console.log("child", opt.assignTo);
                self.process(opt.assignTo);
            } else {
                self.process();
            }
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        this.activate();

        this.disStdTextElement = {
            "id":         "tadisstdtext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardTextModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CADiscrepancyParentId", displayAdminPane);
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadCADiscrepancyData();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.adminDrawerView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                super.checkValidationType(this.adminDrawerView, this.receiving, this.updateCaType, this);
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.generalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsResponseActionView = {
            "connectWith": '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.responseActionView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsContainmentActionView = {
            "connectWith": '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.containmentActionView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsRiskAssessmentView = {
            "connectWith": '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.riskAssessmentView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsPopupView = {
            "connectWith": '#NCDispositionId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.popupView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };

        this.sortableOptionsResponseActionView = {
            "disabled": true
        };
        this.sortableOptionsContainmentActionView = {
            "disabled": true
        };
        this.sortableOptionsRiskAssessmentView = {
            "disabled": true
        };
        //Disable drag and drop when accessType is 'N' or 'V'
        if ( !this.userData.isWebAdmin  || !this.isFromCaUIConfig || this.isViewOnlyUIConfig()) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars () {
        let isViewOnly = this.isViewOnlyUIConfig();
        this.discrepancyAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.eraAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.containmentAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.riskAssessmentAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.standardTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.closureAttachmentSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.discrepancyAttachSettings );
        this.setupAttachBars( this.eraAttachSettings );
        this.setupAttachBars( this.containmentAttachSettings );
        this.setupAttachBars( this.riskAssessmentAttachSettings );
        this.setupAttachBars( this.standardTextAttachSettings );
        this.setupAttachBars( this.closureAttachmentSettings );
    }

    assingViewDataSources ( generalView, responseActionView, containmentActionView, riskAssessmentView, adminDrawerView, popupView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( responseActionView );
        this.assignUILayoutDataSources( containmentActionView );
        this.assignUILayoutDataSources( riskAssessmentView );
        this.assignUILayoutDataSources( adminDrawerView );
        this.assignUILayoutDataSources( popupView );
    }

    dataModified () {
        this.domain.setIsCaUpdating( true );
        //Lock the record
        if (this.domain.lockedSn != this.rskRecord.rsksn) {
            super.lockCa(this.rskRecord.rsksn);
        }
    }

    defaultUiFields () {
        this.adminDrawerView = [];
        this.popupView = [];
        this.generalView = [
            {
                "id":                      "caLetter",
                "elementType":             "input",
                "displayLabelID":          "LETTER",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-2',
                "dataSourceName":          "caLineItem",
                "bindValue":               "caLetter",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "LETTER"
            },
            {
                "id":                      "letterHighest",
                "elementType":             "input",
                "displayLabelID":          "HIGHEST_LETTER",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-2',
                "dataSourceName":          "scope",
                "bindValue":               "letterHighest",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "HIGHEST_LETTER"
            },
            {
                "id":                      "revisedBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "revisedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "revisedDate",
                "elementType":             "input",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "revisedDate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "caCategory",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CATEGORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "caCategoryCode",
                "bindValue":               "caCategory",
                "codePropertyName":        "caCategory",
                "descriptionPropertyName": "caCategoryDesc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "drawRedBorder":           false,
                "helpdoc_key": "CATEGORY_CODE"
            },
            {
                "id":                      "processCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "PROCESS_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "caProcessCode",
                "bindValue":               "processCode",
                "codePropertyName":        "processCode",
                "descriptionPropertyName": "processDesc",
                "drawRedBorder":           false,
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key": "PROCESS_CODE"
            },
            {
                "id":                      "defectLocation",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "DEFECT_LOCATION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "defectLocation",
                "dropdownselection":       "caLocationCode",
                "codePropertyName":        "defectLocation",
                "descriptionPropertyName": "defectLocDesc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key": "DEFECT_LOCATION"
            },
            {
                "id":                      "d2ProblemDefined",
                "elementType":             "checkbox",
                "displayLabelID":          "DISCREPANCY_DEFINED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "d2ProblemDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "descriptionText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "DISCREPANCY_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "descriptionText",
                "width":                   "col-xs-12 col-sm-12 col-md-12",
                "attachmentSettingsName":  "discrepancyAttachSettings",
                "attachmentSaveEventName": "saveDiscrepancyAttachments",
                "ngChangeEventName":       "updateDiscrepancyText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "DESCRIPTION"
            }
        ];

        this.responseActionView = [
            {
                "id":                      "eraText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "ERA_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "eraText",
                "attachmentSettingsName":  "eraAttachSettings",
                "attachmentSaveEventName": "saveEraAttachments",
                "ngChangeEventName":       "updateEraText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "dateEraComplete",
                "elementType":             "input",
                "displayLabelID":          "DATA_ERA_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "dateEraComplete",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "eraImplemented",
                "elementType":             "checkbox",
                "displayLabelID":          "ERA_IMPLEMENTED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "eraImplemented",
                "ngChangeEventName":       "setResetEra",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "eraPerformedBy",
                "elementType":             "input",
                "displayLabelID":          "ERA_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "eraPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownERAPerformedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
        ];
        this.containmentActionView = [
            {
                "id":                      "containmentText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CONTAINMENT_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "containmentText",
                "attachmentSettingsName":  "containmentAttachSettings",
                "attachmentSaveEventName": "saveContainmentAttachments",
                "ngChangeEventName":       "updateContainmentText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COMMENTS_GLOBAL"
            },
            {
                "id":                      "dateContainmentDue",
                "elementType":             "date",
                "displayLabelID":          "DATE_CONTAINMENT_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "dateContainmentDue",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "DATE_CONTAINMENT_DUE"
            },
            {
                "id":                      "containPerformedBy",
                "elementType":             "input",
                "displayLabelID":          "CONTAINMENT_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "containPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownContainPerformedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PERFORMED_BY"
            },
            {
                "id":                      "dateContainComplete",
                "elementType":             "input",
                "displayLabelID":          "DATE_CONTAINMENT_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "dateContainComplete",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "DATE_COMPLETED"
            },
            {
                "id":                      "containImplemented",
                "elementType":             "checkbox",
                "displayLabelID":          "CONTAINMENT_IMPLEMENTED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "containImplemented",
                "ngChangeEventName":       "setResetContainment",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "CONTAINMENT_IMPLEMENTED"
            },
        ];

        this.riskAssessmentView = [
            {
                "id":                      "riskAssessmentText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "RISK_ASSESSMENT_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "riskAssessmentText",
                "attachmentSettingsName":  "riskAssessmentAttachSettings",
                "attachmentSaveEventName": "saveRiskAssessmentAttachments",
                "ngChangeEventName":       "updateRiskAssessmentText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COMMENTS_GLOBAL"
            },
            {
                "id":                      "riskCompletedBy",
                "elementType":             "input",
                "displayLabelID":          "RISK_ASSESSMENT_COMPLETED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "riskCompletedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRiskCompletedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COMPLETED_BY"
            },
            {
                "id":                      "riskAssessmentLevel",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "RISK_ASSESSMENT_LEVEL",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "riskAssessmentList",
                "codePropertyName":        "id",
                "descriptionPropertyName": "description",
                "bindValue":               "riskAssessmentLevel",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "RISK_ASSESSMENT_LEVEL"
            },
            {
                "id":                      "dateRiskCompleted",
                "elementType":             "input",
                "displayLabelID":          "DATA_RISK_ASSESSMENT_COMPLETED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "dateRiskCompleted",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COMPLETED"
            },
            {
                "id":                      "riskCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "RISK_ASSESSMENT_COMPLETED",
                "isRequired":              true,
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "riskCompleted",
                "ngChangeEventName":       "setResetRiskAssessment",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key": "DATE_COMPLETED"
            },
        ];
    }

    drilldownRevisedBy () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.rskLineItem.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    drilldownERAPerformedBy () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.rskLineItem.eraPerformedBy, this.vari[0].ERA_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    drilldownContainPerformedBy () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.rskLineItem.containPerformedBy, this.vari[0].CONTAINMENT_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    drilldownRiskCompletedBy () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.rskLineItem.riskCompletedBy, this.vari[0].RISK_ASSESSMENT_COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    loadCADiscrepancyData () {
        this.bindDataToScreen();
        if ( this.rskRecord && this.rskRecord.rsksn > 0 ) {
            // super.lockCa( this.rskRecord.rsksn );
            super.setHeaderInfo(this.rskRecord, this.parentScope);
        }
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen () {
        this.rskProcessingData = this.domain.getRskData();
        this.loadContainmentTexts();
        // this.rskLineItem = this.rskProcessingData.rsklineD[0];
        this.rskLineItem = this.getRSKLine( 'A' );
        // this.formatDate();
        if ( !this.objectIsEmpty( this.rskLineItem ) ) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine().rskLetter;
            this.rskLineItemOrig = jQuery.extend( true, {}, this.rskLineItem );
        } else {
            //Create one if no letter exist
            this.scope.currentNumber = -1;
            this.rskProcessingData.rsklineD = [];
            if ( this.rskRecord ) {
                this.clickAdd();
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    forcedProcessCode () {
        if ( this.rskData.rskTypes && this.rskData.rskTypes.forceProcessDis && this.lookUpUIElementById ) {
            this.lookUpUIElementById.processCode.isReadOnly = true;
            this.rskLineItem.processCode = this.rskData.rskTypes.forceProcessDis;
        }
    }

    /** Disable and enable field based on CA type */
    setElementState ( element, readOnlyValue, validateValue, forceRequired, editWoRevValue ) {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() ) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !( (this.rsknEditThisStatus && this.rskRecord.rskStatus.match(/^(NEW|NA)$/) ) || ( editWoRevValue && editWoRevValue == 'T' && this.rsknEditWithoutReverse ) );
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessCaType;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView.length; i++) {
                let hiddenElement = this.adminDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.generalView = this.generalView.filter(function (el) {
                    return el.id != element;
                });
                this.responseActionView = this.responseActionView.filter(function (el) {
                    return el.id != element;
                });
                this.containmentActionView = this.containmentActionView.filter(function (el) {
                    return el.id != element;
                });
                this.riskAssessmentView = this.riskAssessmentView.filter(function (el) {
                    return el.id != element;
                });
                this.popupView = this.popupView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields () {
        let caType = this.rskData.rskTypes ? this.rskData.rskTypes : this.domain.getRskType();
        if (caType) {
            caType.typeStyle === 'T' ? this.lookUpUIElementById.descriptionText.displayLabelID = "D2_DISCREPANCY_DESCRIPTION" : this.lookUpUIElementById.descriptionText.displayLabelID = "DISCREPANCY_DESCRIPTION";

            this.setElementState( "descriptionText", "F", "O", caType.mustEnterDiscrepancyDesc == "P" ? "T" : "F", this.rskType.editDiscDescOnDiscrepTab );
            this.setElementState( "d2ProblemDefined", "F", this.rskType.typeStyle == "T" ? "O" : "D", "F" );
            this.setElementState( "dateContainmentDue", this.rskPwadmin.allowDateContainEdit == "F" ? "T" : "F", "O", "F" );
            this.setElementState( "caCategory", caType.lockCategoryFld, caType.rsktegoryValidate, caType.fillCatNew, this.rskType.editCatOnDiscrepTab );
            this.setElementState( "processCode", caType.lockProcessFld, caType.processValidate, caType.fillPcNew, this.rskType.editProcessOnDiscrepTab );
            this.setElementState( "defectLocation", caType.lockDefLocFld, caType.defLocValidate, "F", this.rskType.editDefLocOnDiscrepTab );
            if ( caType.containment === 'T' ) {
                this.setElementState( "containmentText", "F", "O", caType.mustEnterContainmentText );
            }
            if ( caType.useRiskAssessment === 'T' ) {
                this.setElementState( "riskAssessmentLevel", this.rskPwadmin.allowEditRiskAssessment == "F" ? "T" : "F", "O", "T" );
                this.setElementState( "riskCompleted", this.rskPwadmin.allowEditRiskAssessment == "F" ? "T" : "F", "O", "T" );
            }
            setTimeout(() =>{
                $('#descriptionText').attr('contenteditable', !this.lookUpUIElementById["descriptionText"].isReadOnly);
                $('#containmentText').attr('contenteditable', !this.lookUpUIElementById["containmentText"].isReadOnly);
            });
        }
        if (this.isFromCaUIConfig) {
            if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAfrmCaType416)) {
                if (!super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAfrmCaType416)) {
                    this.lookUpUIElementById["eraImplemented"].isReadOnly = true;
                    this.lookUpUIElementById["containImplemented"].isReadOnly = true;
                }
            }
        }
        this.setElementState( "eraText", "F", "O", "F" );
        this.setElementState( "riskAssessmentText", this.rskPwadmin.allowEditRiskAssessment == "F" ? "T" : "F", "O", "F" );
        //set containment element state - due to allowFullAccessDiscrep pwadmin param
        this.setContainmentElementState("containmentText");
        setTimeout(() =>{
            $('#eraText').attr('contenteditable', !this.lookUpUIElementById["eraText"].isReadOnly);
            $('#riskAssessmentText').attr('contenteditable', !this.lookUpUIElementById["riskAssessmentText"].isReadOnly);
        });

        //TODO - Handle all elements in screen in proper way, not just Date Containment Due
        if (!this.lookUpUIElementById.dateContainmentDue.isReadOnly) {
            if (this.rskRecord && (this.rskRecord.rskStatus != 'NEW' || this.rskLineItem.containImplemented == 'T')) {
                this.lookUpUIElementById.dateContainmentDue.isReadOnly = true;
            }
        }
    }

    setContainmentElementState(element) {
        if ( this.userData.menuAccessMap.CAtsDiscrepancy336.accessType == "V" &&  this.rskRecord.rskStatus.match(/^(NEW|NA)$/) && this.rskPwadmin.allowFullAccessDiscrep == "T") {
            this.lookUpUIElementById[element].isReadOnly = false;
        } else {
            if (this.getIsStatusViewOnly() ) {
                this.lookUpUIElementById[element].isReadOnly = true;
            } else {
                this.lookUpUIElementById[element].isReadOnly = !( (this.rsknEditThisStatus && this.rskRecord.rskStatus.match(/^(NEW|NA)$/) ) );
            }
        }
    }

    populateCodes () {
        this.rskLineItem.rskCategoryCode = [];
        if ( this.rskProcessingData.rskCategories ) {
            this.rskLineItem.rskCategoryCode = this.rskProcessingData.rskCategories;
            this.rskLineItem.rskCategoryCode.sort((a, b) => (a.rskCategory > b.rskCategory) ? 1 : -1);
        }
        this.rskLineItem.rskProcessCode = [];
        if ( this.rskProcessingData.rskProcessCodes ) {
            this.rskLineItem.rskProcessCode = this.rskProcessingData.rskProcessCodes;
            this.rskLineItem.rskProcessCode.sort((a, b) => (a.processCode > b.processCode) ? 1 : -1);
        }
        this.rskLineItem.rskLocationCode = [];
        if ( this.rskProcessingData.rskDefectLocation ) {
            this.rskLineItem.rskLocationCode = this.rskProcessingData.rskDefectLocation;
            this.rskLineItem.rskLocationCode.sort((a, b) => (a.defectLocation > b.defectLocation) ? 1 : -1);
        }

        var i = 0;
        this.rskLineItem.riskAssessmentList = [];
        if ( this.rskProcessingData.riskAssessmentLevels ) {
            for ( i = 0; i < this.rskProcessingData.riskAssessmentLevels.length; i++ ) {
                this.rskLineItem.riskAssessmentList.push({
                    "id":          this.rskProcessingData.riskAssessmentLevels[i].riskAssessmentLevel,
                    "description": this.rskProcessingData.riskAssessmentLevels[i].riskAssessmentDescription
                });
            }
            this.rskLineItem.riskAssessmentList.sort((a, b) => (a.id > b.id) ? 1 : -1);
        }
    }

    saveData ( cleanup, riskAssesment ) {
        if (!this.rskRecord) {
            return this.$q.resolve(false);
        }
        let promise;
        if (this.rskLineItem.riskInitiated) {
            if (!riskAssesment) {
                promise = this.checkRiskAssesment();
            } else {
                promise = this.$q.resolve(true);
            }
        } else {
            promise = this.$q.resolve(true);
        }
        return this.$q((resolve, reject) => {
            promise.then(flag => {
                if (flag) {
                    this.saveCustomElementsData(this.rskLineItem.rskLetter);

                    let calineDList = angular.copy( this.rskProcessingData.rsklineD );
                    for ( var i = 0; i < calineDList.length; i++ ) {
                        calineDList[i].dateContainmentDue = this.dateToFrmtDate( calineDList[i].dateContainmentDue );
                    }

                    this.domain.clearMemoText();

                    let params = {
                        "caLineDList":  calineDList,
                        "casn":         this.rskRecord.rsksn,
                        "businessUnit": this.userData.businessUnit,
                        "loginId":      this.userData.loginId,
                        "correct":      {
                            ...angular.copy(this.rskRecord),
                            "nextEscDate": this.dateToFrmtDate(this.rskRecord.nextEscDate)
                        },
                    };

                    params.riskInitiated = this.rskLineItem.riskInitiated ? true : false;
                    super.formatDatesDB(params.correct);

                    if ( cleanup ) {
                        super.saveAndCleanup( params, cleanup );
                        resolve(true);
                    } else {
                        return this.rskProcessingService.saveCaDiscrepancy( params )
                            .then( data => {
                                $log.info( 'Received: ', data );
                                let message = data.message;
                                if ( message ) {
                                    if ( message.indexOf( "exception" ) >= 0 ) {
                                        this.warningMessage = message;
                                    } else {
                                        this.warningMessage = this.vari[0][message];
                                    }
                                    angular.element( '#warningMessCaDis' ).modal( 'show' );
                                    resolve(true);
                                } else {
                                    if (data.rskLineCls) {
                                        this.domain.rskData.rskClosure = data.rskLineCls;
                                    }
                                    if (!this.rskLineItem.riskInitiated) {
                                        this.rskProcessingData.rsklineD = data.rskLineDList;
                                        this.loadContainmentTexts();
                                        this.rskLineItem = this.getRSKLine( this.getLetterFromNumber( this.scope.currentNumber ) );
                                        this.updateViewsSave();
                                    } else {
                                        if (data.correct) {
                                            this.rskRecord = this.rskData.rskResults = angular.copy(data.correct);
                                            super.setHeaderInfo(this.rskRecord, this.parentScope);
                                            this.domain.setCaRecord(this.rskRecord);
                                            this.domain.setSelectedListRow(this.rskRecord);
                                            this.domain.rskData.rskResults = this.rskRecord;
                                            this.domain.setIsCaUpdating(false);
                                            this.$state.go( "app.riskmanagement.rskidentification", { } );
                                        }
                                    }
                                    resolve(true);
                                }
                            } );
                    }
                } else {
                    resolve(false);
                }
            });
        });
    }

    checkRiskAssesment() {
        return this.$q((resolve, reject) => {
            if (this.rskLineItem.riskInitiated) {
                let warningMessage = this.vari[0].SELECT_NEW_RSK_FROM_RISK;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.openCaTypeChangeModal();
                            resolve(false);
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            delete this.rskLineItem.riskInitiated;
                            resolve(true);
                        }
                    });
            } else {
                resolve(true);
            }
        });
    }

    clickPrevious () {
        $log.info( 'clickPrevious' );
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        let self = this;
        this.saveData().then( (flag) => {
            if (flag) {
                self.scope.currentNumber--;
                self.rskLineItem = self.getRSKLine( self.getLetterFromNumber( self.scope.currentNumber ) );
                self.updateViews();
            }
        } );
    }

    clickNext () {
        $log.info( 'clickNext' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        let self = this;
        this.saveData().then( (flag) => {
            if (flag) {
                self.scope.currentNumber++;
                self.rskLineItem = self.getRSKLine( self.getLetterFromNumber( self.scope.currentNumber ) );
                self.updateViews();
            }
        } );
    }

    clickFirst () {
        $log.info( 'clickFirst' );
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        let self = this;
        this.saveData().then( (flag) => {
            if (flag) {
                self.scope.currentNumber = 0;
                self.rskLineItem = self.getRSKLine( self.getLetterFromNumber( self.scope.currentNumber ) );
                self.updateViews();
            }
        } );
    }

    clickLast () {
        $log.info( 'clickLast' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        this.scope.currentNumber = this.getNumberFromLetter( this.scope.letterHighest );
        this.rskLineItem = this.getRSKLine( this.scope.letterHighest );
        this.updateViews();
    }

    clickAdd () {
        $log.info( 'clickAdd' );
        if ( this.scope.letterHighest === 'ZZ' ) {
            this.warningMessage = 'You have already created the maximum number of CA Lines. Please delete one and try again.';
            angular.element( '#warningMessCaDis' ).modal( 'show' );
            return;
        }
        this.saveData(false, true).then( (flag) => {
            if (flag) {
                this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter( this.scope.letterHighest ) + 1 : 0;
                this.rskLineItem =
                {
                    "casn":                       this.rskRecord.rsksn,
                    "caLetter":                   this.getLetterFromNumber( this.scope.currentNumber ),
                    "discrepMtsn":                0,
                    "revisedBy":                  null,
                    "revisedDate":                null,
                    "popupComplete":              'F',
                    "attachmentGrp":              0,
                    "caCategory":                 '',
                    "businessUnit":               this.userData.businessUnit,
                    "revision":                   1,
                    "isTextRevised":              'F',
                    "processCode":                '',
                    "caLetterOrd":                0,
                    "isPopupRevised":             'F',
                    "isAttachmentRevised":        'F',
                    "eraImplemented":             'F',
                    "eraPerformedBy":             '',
                    "dateEraComplete":            null,
                    "eraMtsn":                    0,
                    "eraAttachmentGrp":           0,
                    "isEraTextRevised":           'F',
                    "isEraAttachmentRevised":     'F',
                    "containImplemented":         'F',
                    "containPerformedBy":         '',
                    "dateContainComplete":        null,
                    "containMtsn":                0,
                    "containAttachmentGrp":       0,
                    "isContainTextRevised":       'F',
                    "isContainAttachmentRevised": 'F',
                    "d2ProblemDefined":           'F',
                    "dateContainmentDue":         this.rskData.rskTypes.containment == 'T' ? (this.rskData.rskTypes.defaultContainDays ? this.getNextDateInRange() : new Date()) : null,
                    "isLetterDeleted":            'F',
                    "defectLocation":             '',
                    "riskCompleted":              'F',
                    "riskCompletedBy":            '',
                    "dateRiskCompleted":          null,
                    "riskMtsn":                   0,
                    "riskAttachmentGrp":          0,
                    "isRiskTextRevised":          'F',
                    "isRiskAttachmentRevised":    'F',
                    "riskAssessmentLevel":        ''
                };

                if (this.shouldLoadDefaultDiscrepancyText()) {
                    this.handleCaDiscrepancyLineLoad();
                    this.handleDefaultDiscrepanyDesc(this.rskType.rskTypeExt).then(()=>{
                        this.saveData();
                    });
                } else {
                    this.handleCaDiscrepancyLineLoad();
                    this.saveData();
                }
            }
        } );
    }

    handleCaDiscrepancyLineLoad () {
        this.rskProcessingData.rsklineD.push( this.rskLineItem );
        this.scope.letterHighest = this.rskLineItem.rskLetter;
        this.updateViews();
    }

    shouldLoadDefaultDiscrepancyText () {
        return this.rskType.rskTypeExt && this.rskType.rskTypeExt.discrepancyDesc && ((!this.isNullOrEmpty(this.rskData.rskResults.modLinkSn) && (!this.rskData.rskResults.discrepMtsn || this.rskData.rskResults.discrepMtsn == 0)) || this.isNullOrEmpty(this.rskData.rskResults.modLinkSn));
    }

    handleDefaultDiscrepanyDesc (caTypeExt) {
        return this.getDefaultDiscrepanyDescData(caTypeExt.discrepancyDesc, caTypeExt.discrepancyDescTable).then(      (discrepancyDescData)=>{
            this.rskLineItem.discrepMtsn = discrepancyDescData.standMessMtsn || discrepancyDescData.standardTextMtsn;
            this.rskLineItem.discrepModuleType = discrepancyDescData.moduleType || "RSK";
            return this.getStandardTextMemo(discrepancyDescData).then(() => {
                return this.actuallyAppendStandardText('R');
            });
        });
    }

    getDefaultDiscrepanyDescData (discrepancyDesc, discrepancyDescTable) {
        if (discrepancyDescTable == 'CaStdLines') {
            return this.getMessagenumFromCaStdLines (discrepancyDesc);
        } else if (discrepancyDescTable == 'GStandardText') {
            return this.getMessagenumFromGStandardText (discrepancyDesc);
        }
    }

    getMessagenumFromCaStdLines (discrepancyDesc) {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "caType":         this.rskData.rskTypes.type,
            "useCaToStdText": this.rskData.rskTypes.useCaToStdText,
            "messagenum":     discrepancyDesc
        };

        return this.rskProcessingService.getStandardText( params )
            .then( data => {
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return {};
                } else {
                    return { ...data.standardTexts[0], "moduleType": "RSK" } || {};
                }
            } );
    }

    getMessagenumFromGStandardText (discrepancyDesc) {
        let params = {
            "standardText": {
                "appliesToCaDiscrepancy": 'T',
                "businessUnit":           this.userData.businessUnit,
                "RStatus":                'A',
                "shortDesc":              discrepancyDesc
            },
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };

        return this.rskProcessingService.getStandardTextList( params )
            .then( data => {
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return {};
                } else {
                    return { ...data.standardTextList[0], "moduleType": "G" } || {};
                }
            } );
    }

    clickDelete () {
        $log.info( 'clickDelete' );
        if ( this.scope.currentNumber !== this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        const index = this.getRSKLineIndex( this.getHighestCALine().rskLetter );
        this.rskProcessingData.rsklineD.splice( index, 1 );
        this.scope.currentNumber--;
        this.rskLineItem = this.getRSKLine( this.getLetterFromNumber( this.scope.currentNumber ) );
        this.scope.letterHighest = this.getHighestCALine().rskLetter ? this.getHighestCALine().rskLetter : '';
        this.updateViews();
        this.saveData(false, true);
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.domain.clearMemoText();
        this.rskLineItem = this.rskProcessingData.rsklineD[this.scope.currentNumber] = jQuery.extend( true, {}, this.rskLineItemOrig );
        this.updateViews();
    }

    getRSKLine ( currentLetter ) {
        this.resetMemoTextFlags();
        if ( currentLetter != '' ) {
            if ( this.rskProcessingData.rsklineD && this.rskProcessingData.rsklineD.length > 0 ) {
                for ( let i = 0; i < this.rskProcessingData.rsklineD.length; i++ ) {
                    if ( this.rskProcessingData.rsklineD[i].rskLetter === currentLetter ) {
                        return this.rskProcessingData.rsklineD[i];
                    }
                }
            }
        }
        return {};
    }

    getRSKLineIndex ( currentLetter ) {
        if ( this.rskProcessingData.rsklineD && this.rskProcessingData.rsklineD.length > 0 ) {
            for ( let i = 0; i < this.rskProcessingData.rsklineD.length; i++ ) {
                if ( this.rskProcessingData.rsklineD[i].rskLetter === currentLetter ) {
                    return i;
                }
            }
        }
        return -1; //Line doesn't exist
    }

    getLetterFromNumber ( currentNumber ) {
        if ( currentNumber < 0 ) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if ( currentNumber / 26 < 1 ) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode( ( currentNumber / 26 ) + 64 );
        }
        secondLetter = String.fromCharCode( ( currentNumber % 26 ) + 65 );
        return firstLetter + secondLetter;
    }

    getNumberFromLetter ( letter ) {
        if ( letter.length > 1 ) {
            return ( letter.charCodeAt( 0 ) - 64 ) * 26 + letter.charCodeAt( 1 ) - 65;
        } else {
            return letter.charCodeAt( 0 ) - 65;
        }
    }

    getHighestCALine () {
        if ( this.rskProcessingData.rsklineD && this.rskProcessingData.rsklineD.length > 0 ) {
            let largestCALineIndex = 0;
            for ( let i = 0; i < this.rskProcessingData.rsklineD.length; i++ ) {
                if ( this.getNumberFromLetter( this.rskProcessingData.rsklineD[i].rskLetter ) > this.getNumberFromLetter( this.rskProcessingData.rsklineD[largestCALineIndex].rskLetter ) ) {
                    largestCALineIndex = i;
                }
            }
            return this.rskProcessingData.rsklineD[largestCALineIndex];
        }
        return {};
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.rskLineItemOrig = jQuery.extend( true, {}, this.rskLineItem );
        this.loadCustomElementsData(this.rskLineItem.rskLetter);
        this.forcedProcessCode();
        this.formatDate();
        this.populateCodes();
        this.discrepancyAttachSettings.attachmentGrp = this.rskLineItem.attachmentGrp;
        this.eraAttachSettings.attachmentGrp = this.rskLineItem.eraAttachmentGrp;
        this.containmentAttachSettings.attachmentGrp = this.rskLineItem.containAttachmentGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.rskLineItem.riskAttachmentGrp;
        this.assingViewDataSources( this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView, this.popupView );
        this.timeout(() => {
            this.loadMemoTextForLetter( this.rskLineItem );
        }, 100);
    }

    updateViewsSave () {
        $log.info( 'updateViews' );
        this.domain.setIsCaCreating( false );
        this.domain.setIsCaUpdating( false );
        if (this.domain.getRskRecord() && this.domain.getRskRecord().rsksn && !this.domain.lockedByOther) {
            this.unlockCa(this.domain.getRskRecord().rsksn);
        }
        this.rskLineItemOrig = jQuery.extend( true, {}, this.rskLineItem );
        this.forcedProcessCode();
        this.formatDate();
        this.populateCodes();
        this.discrepancyAttachSettings.attachmentGrp = this.rskLineItem.attachmentGrp;
        this.eraAttachSettings.attachmentGrp = this.rskLineItem.eraAttachmentGrp;
        this.containmentAttachSettings.attachmentGrp = this.rskLineItem.containAttachmentGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.rskLineItem.riskAttachmentGrp;
        this.assingViewDataSources( this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView, this.popupView );
        // this.loadMemoTextForLetter( this.rskLineItem );
    }

    updateMemosTextForLetter () {
        if ( this.rskLineItem.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.rskLineItem.discrepMtsn, this.rskLineItem.descriptionText );
        }

        if ( this.rskLineItem.isEraTextRevised == 'T' ) {
            this.domain.setMemoText( this.rskLineItem.eraMtsn, this.rskLineItem.eraText );
        }

        if ( this.rskLineItem.isContainTextRevised == 'T' ) {
            this.domain.setMemoText( this.rskLineItem.containMtsn, this.rskLineItem.containmentText );
        }

        if ( this.rskLineItem.isRiskTextRevised == 'T' ) {
            this.domain.setMemoText( this.rskLineItem.riskMtsn, this.rskLineItem.riskAssessmentText );
        }
    }

    loadContainmentTexts () {
        if (this.rskProcessingData.rsklineD) {
            for (let item of this.rskProcessingData.rsklineD) {
                let containmentMemoReqDto = {
                    "moduleType":   "RSK",
                    "rStatus":      "A",
                    "mtsn":         item.containMtsn,
                    "businessUnit": this.userData.businessUnit
                };

                if (containmentMemoReqDto.mtsn != null && containmentMemoReqDto.mtsn != 0) {
                    let coMemoText = this.domain.getMemoText(containmentMemoReqDto.mtsn);

                    if (coMemoText != null) {
                        item.containmentText = coMemoText;
                    } else {
                        this.rskProcessingService.getMemoText(containmentMemoReqDto)
                            .then(data => {
                                item.containmentText = data.text;
                                this.domain.setMemoText(containmentMemoReqDto.mtsn, data.text);
                            });
                    }
                } else {
                    this.rskLineItem.containmentText = '';
                }
            }
        }
    }

    loadMemoTextForLetter ( caLineItem ) {
        let descriptionMemoReqDto = {
            "moduleType":   caLineItem.discrepModuleType || "RSK",
            "rStatus":      "A",
            "mtsn":         caLineItem.discrepMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            let deMemoText = this.domain.getMemoText( descriptionMemoReqDto.mtsn );

            if ( deMemoText != null ) {
                this.rskLineItem.descriptionText = deMemoText;
            } else {
                this.rskProcessingService.getMemoText( descriptionMemoReqDto )
                    .then( data => {
                        this.rskLineItem.descriptionText = data.text;
                        this.domain.setMemoText( descriptionMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.rskLineItem.descriptionText = "";
            this.domain.setMemoText( 0, "" );
        }

        let eraMemoReqDto = {
            "moduleType":   "RSK",
            "rStatus":      "A",
            "mtsn":         this.rskLineItem.eraMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( eraMemoReqDto.mtsn != null && eraMemoReqDto.mtsn != 0 ) {
            let erMemoText = this.domain.getMemoText( eraMemoReqDto.mtsn );

            if ( erMemoText != null ) {
                this.rskLineItem.eraText = erMemoText;
            } else {
                this.rskProcessingService.getMemoText( eraMemoReqDto )
                    .then( data => {
                        this.rskLineItem.eraText = data.text;
                        this.domain.setMemoText( eraMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.rskLineItem.eraText = '';
        }

        let containmentMemoReqDto = {
            "moduleType":   "RSK",
            "rStatus":      "A",
            "mtsn":         this.rskLineItem.containMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( containmentMemoReqDto.mtsn != null && containmentMemoReqDto.mtsn != 0 ) {
            let coMemoText = this.domain.getMemoText( containmentMemoReqDto.mtsn );

            if ( coMemoText != null ) {
                this.rskLineItem.containmentText = coMemoText;
            } else {
                this.rskProcessingService.getMemoText( containmentMemoReqDto )
                    .then( data => {
                        this.rskLineItem.containmentText = data.text;
                        this.domain.setMemoText( containmentMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.rskLineItem.containmentText = '';
        }

        let riskAssessmentMemoReqDto = {
            "moduleType":   "RSK",
            "rStatus":      "A",
            "mtsn":         this.rskLineItem.riskMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( riskAssessmentMemoReqDto.mtsn != null && riskAssessmentMemoReqDto.mtsn != 0 ) {
            let riMemoText = this.domain.getMemoText( riskAssessmentMemoReqDto.mtsn );

            if ( riMemoText != null ) {
                this.rskLineItem.riskAssessmentText = riMemoText;
            } else {
                this.rskProcessingService.getMemoText( riskAssessmentMemoReqDto )
                    .then( data => {
                        this.rskLineItem.riskAssessmentText = data.text;
                        this.domain.setMemoText( riskAssessmentMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.rskLineItem.riskAssessmentText = '';
        }
    }

    saveDiscrepancyAttachments ( attachmentGrp ) {
        this.rskLineItem.attachmentGrp = attachmentGrp;
        this.rskLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    saveEraAttachments ( attachmentGrp ) {
        this.rskLineItem.eraAttachmentGrp = attachmentGrp;
        this.rskLineItem.isEraAttachmentRevised = 'T';
        this.dataModified();
    }

    saveContainmentAttachments ( attachmentGrp ) {
        this.rskLineItem.containAttachmentGrp = attachmentGrp;
        this.rskLineItem.isContainAttachmentRevised = 'T';
        this.dataModified();
    }

    saveRiskAssessmentAttachments ( attachmentGrp ) {
        this.rskLineItem.riskAttachmentGrp = attachmentGrp;
        this.rskLineItem.isRiskAttachmentRevised = 'T';
        this.dataModified();
    }

    setResetEra () {
        let today = new Date();
        this.rskLineItem.eraImplemented === 'T' ? this.rskLineItem.dateEraComplete = this.dateToFrmtDate( today ) : this.rskLineItem.dateEraComplete = null;
        this.rskLineItem.eraImplemented === 'T' ? this.rskLineItem.eraPerformedBy = this.userData.loginId : this.rskLineItem.eraPerformedBy = null;
        this.dataModified();
    }

    setResetContainment () {
        console.log( "setResetContainment" );
        let today = new Date();
        this.rskLineItem.containImplemented === 'T' ? this.rskLineItem.dateContainComplete = this.dateToFrmtDate( today ) : this.rskLineItem.dateContainComplete = null;
        this.rskLineItem.containImplemented === 'T' ? this.rskLineItem.containPerformedBy = this.userData.loginId : this.rskLineItem.containPerformedBy = null;
        this.dataModified();
        if ( this.rskRecord && this.rskLineItem.containImplemented == 'F' && this.rskRecord.rskStatus == 'NEW' ) {
            this.lookUpUIElementById.dateContainmentDue.isReadOnly = false;
        } else if ( this.rskRecord ) {
            this.lookUpUIElementById.dateContainmentDue.isReadOnly = true;
        }
    }

    setResetRiskAssessment () {
        console.log( "setResetRiskAssessment" );
        this.rskLineItem.riskInitiated = false;
        let today = new Date();
        this.rskLineItem.riskCompleted === 'T' ? this.rskLineItem.dateRiskCompleted = this.dateToFrmtDate( today ) : this.rskLineItem.dateRiskCompleted = null;
        this.rskLineItem.riskCompleted === 'T' ? this.rskLineItem.riskCompletedBy = this.userData.loginId : this.rskLineItem.riskCompletedBy = null;
        if (this.rskLineItem.riskCompleted === 'T' && this.rskRecord.rskRev === "A") {
            this.rskLineItem.riskInitiated = true;
        }
        this.dataModified();
    }

    updateDiscrepancyText () {
        console.log( "updateDiscrepancyText" );
        this.rskLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    updateEraText () {
        this.rskLineItem.isEraTextRevised = 'T';
        this.dataModified();
    }

    updateContainmentText () {
        this.rskLineItem.isContainTextRevised = 'T';
        this.dataModified();
    }

    updateRiskAssessmentText () {
        this.rskLineItem.isRiskTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.rskProcessingData.rsklineD ) {
            for ( let i = 0; i < this.rskProcessingData.rsklineD.length; i++ ) {
                this.rskProcessingData.rsklineD[i].isTextRevised = 'F';
                this.rskProcessingData.rsklineD[i].isEraTextRevised = 'F';
                this.rskProcessingData.rsklineD[i].isContainTextRevised = 'F';
                this.rskProcessingData.rsklineD[i].isRiskTextRevised = 'F';
                this.rskProcessingData.rsklineD[i].isAttachmentRevised = 'F';
                this.rskProcessingData.rsklineD[i].isEraAttachmentRevised = 'F';
                this.rskProcessingData.rsklineD[i].isContainAttachmentRevised = 'F';
                this.rskProcessingData.rsklineD[i].isRiskAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.discrepancyAttachSettings.isViewOnly = true;
        this.eraAttachSettings.isViewOnly = true;
        this.containmentAttachSettings.isViewOnly = true;
        this.riskAssessmentAttachSettings.isViewOnly = true;
        this.standardTextAttachSettings.isViewOnly = true;
        setTimeout(() =>{
            $('#descriptionText').attr('contenteditable', false);
            $('#eraText').attr('contenteditable', false);
            $('#containmentText').attr('contenteditable', false);
            $('#riskAssessmentText').attr('contenteditable', false);
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = [ this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView, this.popupView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
        if (this.rskRecord && this.rskRecord.rskStatus != "NEW" || this.domain.getRskPwadmin().allowProcNew !== "T") {
            disabled = true;
        }
        this.domain.setProcessEnabled( !disabled );
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly || super.objectIsEmpty( this.rskRecord );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( this.isFromCaUIConfig == false ) {
            if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.CAtsDiscrepancy336 ) ) {
                if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.CAtsDiscrepancy336 ) ) {
                    this.setIsStatusViewOnly( false );
                    this.domain.userHasEditAccess = true;
                } else {
                    this.setScreenViewOnly();
                }
            } else {
                this.setScreenViewOnly();
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_RSK_NEW;
                this.$state.go( 'error', { "data": this.warningMessage } );
            }
        }
    }

    // validateNclinesData () {
    //     // $log.info("validateNclinesData");
    //     let deferred = this.$q.defer();
    //     this.origIdx = this.scope.currentNumber;
    //     let promise1 = this.preloadAllMemos();
    //     promise1.then( () => {
    //         this.validateNclinesRequired( 0, deferred );
    //     }, () => {
    //         deferred.reject( "nclines not valid" );
    //     } );

    //     return deferred.promise;
    // }

    loadDescMemoTextForLetter ( caLineItem ) {
        var deferred = this.$q.defer();

        let descriptionMemoReqDto = {
            "moduleType":   "RSK",
            "rStatus":      "A",
            "mtsn":         caLineItem.discrepMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            let deMemoText = this.domain.getMemoText( descriptionMemoReqDto.mtsn );

            if ( deMemoText != null ) {
                caLineItem.descriptionText = deMemoText;
                deferred.resolve( [] );
            } else {
                this.rskProcessingService.getMemoText( descriptionMemoReqDto )
                    .then( data => {
                        if ( data && data.text !== null && data.text !== "" ) {
                            caLineItem.descriptionText = data.text;
                            this.domain.setMemoText( descriptionMemoReqDto.mtsn, data.text );
                        }
                        deferred.resolve( [] );
                    } );
            }
        } else {
            this.rskLineItem.descriptionText = "";
            this.domain.setMemoText( 0, "" );
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    // Need memos loaded so we can do validation correctly
    preloadAllMemos () {
        var deferred = this.$q.defer();
        var promiseList = [];
        for ( let i = 0; i < this.rskProcessingData.rsklineD.length;i++ ) {
            let promise = this.loadMemosForLine( i );
            promiseList.push( promise );
        }

        Promise.all( promiseList ).then( function () {
            deferred.resolve( [] );
        } );
        return deferred.promise;
    }

    loadMemosForLine ( lineIndex ) {
        var deferred = this.$q.defer();
        if ( lineIndex > -1 && this.rskProcessingData.rsklineD.length > lineIndex ) {
            let promise1 = this.loadDescMemoTextForLetter( this.rskProcessingData.rsklineD[lineIndex] );
            // let promise2 = this.loadInvestMemoTextForLetter( lineIndex );
            Promise.all( [ promise1 ] ).then( function () {
                deferred.resolve( [] );
            } );
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    process (reassignTo) {
        let deferred = this.$q.defer();
        this.saveData().then( flag => {
            if (flag) {
                let self = this;
                // self.origIdx = self.scope.currentNumber;
                let promise1 = self.preloadAllMemos();
                let promise2 = this.loadCustomElementsDataForValidation(this.rskProcessingData.rsklineD);
                Promise.all( [ promise1, promise2 ] ).then( () => {
                    if ( self.validateCaLines() ) {
                        this.acceptedDescFailLetterList = [];
                        self.processToWCA(reassignTo);
                    }
                    deferred.resolve([]);
                });
            } else
                deferred.resolve([]);
        } );
        return deferred.promise;
    }

    validateCaLines () {
        let self = this;
        self.warningMessage = '';
        self.warningYesNoMessage = '';
        let caType = self.rskData.rskTypes;
        for ( let i = 0; i < self.rskProcessingData.rsklineD.length; i++ ) {
            if ( self.lookUpUIElementById.containmentText.isRequired && (self.isZeroNullOrEmpty( this.stripTagsAndWhitespaceFromHTML(self.rskProcessingData.rsklineD[i].containmentText) ) && self.isZeroNullOrEmpty(this.stripTagsAndWhitespaceFromHTML(self.rskLineItem.containmentText)))) {
            // if(self.lookUpUIElementById["containmentText"].isRequired && self.isZeroNullOrEmpty(self.rskLineItem.containmentText)){
                self.warningMessage = self.vari[0].WARN_CONTAINMENT_REQUIRED + ": " + self.rskProcessingData.rsklineD[i].rskLetter;
            } else if ( self.lookUpUIElementById.riskAssessmentLevel.isRequired && self.isZeroNullOrEmpty( self.rskProcessingData.rsklineD[i].riskAssessmentLevel ) ) {
                self.warningMessage = self.vari[0].WARN_RISK_ASSESSMENT_LEVEL_REQUIRED + ": " + self.rskProcessingData.rsklineD[i].rskLetter ;
            } else if ( self.rskProcessingData.rsklineD[i].riskCompleted === 'F' && caType.useRiskAssessment === 'T' ) {
                self.warningMessage = self.vari[0].WARN_RISK_ASSESSMENT_COMPLETE;
            } else if ( self.rskProcessingData.rsklineD[i].containImplemented === 'F' && caType.containment === 'T' ) {
                self.warningMessage = self.vari[0].WARN_CONTAINMENT_IMPLEMENTED;
            } else if ( self.rskProcessingData.rsklineD[i].eraImplemented === 'F' && caType.emergencyResponse === 'T' ) {
                self.warningMessage = self.vari[0].WARN_ERA_IMPLEMENTED;
            } else if ( self.rskProcessingData.rsklineD[i].d2ProblemDefined === 'F' && caType.typeStyle === 'T' ) {
                self.warningMessage = self.vari[0].WARN_D2_PROBLEM_DEFINED;
            } else if ( !self.rskProcessingData.rsklineD[i].rskCategory && self.lookUpUIElementById.rskCategory.isRequired ) {
                self.warningMessage = self.vari[0].CATEGORY_CODE_REQUIRED + ": " + self.rskProcessingData.rsklineD[i].rskLetter;
            } else if ( !self.rskProcessingData.rsklineD[i].processCode && self.lookUpUIElementById.processCode.isRequired ) {
                self.warningMessage = self.vari[0].PROCESS_CODE_REQUIRED + ": " + self.rskProcessingData.rsklineD[i].rskLetter;
            } else if ( !self.rskProcessingData.rsklineD[i].defectLocation && self.lookUpUIElementById.defectLocation.isRequired ) {
                self.warningMessage = self.vari[0].DEFECT_LOC_REQUIRED + ": " + self.rskProcessingData.rsklineD[i].rskLetter;
            } else if ( !this.stripTagsAndWhitespaceFromHTML(self.rskProcessingData.rsklineD[i].descriptionText) && caType.mustEnterDiscrepancyDesc == "P" ) {
                self.warningMessage = self.vari[0].RSK_DESC_REQUIRED + ": " + self.rskProcessingData.rsklineD[i].rskLetter;
            } else if ( !this.stripTagsAndWhitespaceFromHTML(self.rskProcessingData.rsklineD[i].descriptionText) && caType.mustEnterDiscrepancyDesc == "M" && (!self.acceptedDescFailLetterList || !(self.acceptedDescFailLetterList.indexOf(self.rskProcessingData.rsklineD[i].rskLetter) > -1))) {
                self.warningYesNoMessage = self.vari[0].RSK_DESC_EMPTY_YES_NO;
                self.warningYesNoMessage = self.warningYesNoMessage.replace("%1%", self.rskProcessingData.rsklineD[i].rskLetter);
                self.descValidFailedLetter = self.rskProcessingData.rsklineD[i].rskLetter;
            }
            self.validData = true;
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            self.generalView.forEach(function (element) {
                self.isCustomElementValid(element, self.rskProcessingData.rsklineD[i].rskLetter);
            });
            self.responseActionView.forEach(function (element) {
                self.isCustomElementValid(element, self.rskProcessingData.rsklineD[i].rskLetter);
            });
            self.containmentActionView.forEach(function (element) {
                self.isCustomElementValid(element, self.rskProcessingData.rsklineD[i].rskLetter);
            });
            self.riskAssessmentView.forEach(function (element) {
                self.isCustomElementValid(element, self.rskProcessingData.rsklineD[i].rskLetter);
            });
            self.popupView.forEach(function (element) {
                self.isCustomElementValid(element, self.rskProcessingData.rsklineD[i].rskLetter);
            });
            if (!self.validData) {
                //TODO - Navigate to letter where error is occurred
                // self.loadCustomElementsData(self.rskLineItem.rskLetter);
                // self.checkModifyNcline();
                // self.checkViewUpdate();
            }
            /* Custom Element validation ends */
            if ( self.warningMessage || self.warningYesNoMessage) {
                break;
            }
            // self.rskDescTextContinue = false;
        }
        if ( self.warningMessage && self.warningMessage.length > 0) {
            angular.element( '#warningMessCaDis' ).modal( 'show' );
            self.rskscope.$apply(function () {
                self.warningMessage = self.warningMessage + "";
            });
            return false;
        } else if (self.warningYesNoMessage && self.warningYesNoMessage.length > 0) {
            angular.element( '#warningMessCaDisYesNo' ).modal( 'show' );
            self.rskscope.$apply(function () {
                self.warningYesNoMessage = self.warningYesNoMessage + "";
            });
            return false;
        }
        return true;
    }

    clickWarningYes() {
        switch (this.warningYesNoMessage) {
            case this.vari[0].RSK_DESC_EMPTY_YES_NO.replace("%1%", this.descValidFailedLetter):
                if ( !(this.acceptedDescFailLetterList instanceof Array)) {
                    this.acceptedDescFailLetterList = [];
                }
                this.acceptedDescFailLetterList.push(this.descValidFailedLetter);
                this.process();
                break;
            default:
                break;
        }
    }

    processToWCA (reassignTo) {
        let params = {
            "nextState":    'WCA',
            "currentState": this.rskRecord.rskStatus,
            "casn":         this.rskRecord.rsksn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "reassignTo":   reassignTo,
        };
        $log.info( "processToWCA:params", params );
        this.processCa( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if (message === "ASSIGN_LOGIN") {
                    this.parentScope.forceLoginIdOpen(data.loginIdList);
                } else if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                    angular.element( '#warningMessCaDis' ).modal( 'show' );
                } else {
                    //this.warningMessage = this.vari[0][message];
                    this.warningMessage = ( ( this.vari[0][message] ) ? this.vari[0][message] : message );
                    angular.element( '#warningMessCaDis' ).modal( 'show' );
                }
            } else {
                this.rskData.rskResults = data.rskRecord;
                this.rskData.rsklineCaCo = data.rsklineCaCo;
                this.domain.currentGridResults[this.domain.currentCaRecordIndex] = this.rskData.rskResults;
                this.domain.setSelectedListRow(this.rskData.rskResults);
                super.setHeaderInfo( data.rskRecord, this.parentScope );
                if (this.objectIsEmpty(this.userData.menuAccessMap.CAtsCauseCorrect336) || this.userData.menuAccessMap.CAtsCauseCorrect336 == 'N') {
                    this.$state.go( this.$state.current.name, {}, { "reload": this.$state.current.name } );
                } else {
                    this.$state.go( 'app.riskmanagement.rskidentification', params );
                }
            }
        } );
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let caType = this.rskRecord ? this.rskRecord.rskType : (this.domain.getRskType() ? this.domain.getRskType().type : null);
            let caTypeRev = this.rskRecord ? this.rskRecord.typeRev : (this.domain.getRskType() ? this.domain.getRskType().typeRev : null);
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     caType,
                "typeRev":      caTypeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.responseActionView, uiLayoutObj.containmentActionView, uiLayoutObj.riskAssessmentView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView, this.popupView ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.responseActionView) {
                            this.responseActionView = this.mergeUiLayout(uiLayoutObj.responseActionView, this.responseActionView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.containmentActionView) {
                            this.containmentActionView = this.mergeUiLayout(uiLayoutObj.containmentActionView, this.containmentActionView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.riskAssessmentView) {
                            this.riskAssessmentView = this.mergeUiLayout(uiLayoutObj.riskAssessmentView, this.riskAssessmentView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView = this.mergeUiLayout(uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + caType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }

                this.applyMenuItemAccess();
                this.assingViewDataSources(this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView, this.popupView);
                let combinedArrayOfAllSection = [ this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView, this.popupView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                if (this.isFromCaUIConfig) {
                    // this.setScreenViewOnly();
                    this.setIsStatusViewOnly(true);
                    this.uiConfigSetup(); //Only for CaType maintenance
                } else if (this.rskRecord) {
                    if (!this.rskRecord.rskStatus.match(/^(NEW|NA)$/)) {
                        this.setScreenViewOnly();
                    }
                    // rjw: following NC pattern as we will be layering in other things like edit without reversing soon
                    let userCanEdit = (this.domain.userHasEditAccess && this.rskRecord && this.rskRecord.rskStatus && (this.domain.getIsCaCreating() || !this.rskData.recordAlreadyLocked));
                    let canEditWithoutReverse = this.rskRecord.rskStatus != 'VD' && ((this.rskRecord.rskStatus != 'CLS' && this.domain.getRskPwadmin().alwEditWoRev == 'T') ||
                                                (this.rskRecord.rskStatus == 'CLS' && this.domain.getRskPwadmin().alwEditWoRevCls == 'T'));
                    this.rsknEditThisStatus = userCanEdit && (this.rskRecord.rskStatus == "NEW" || this.rskRecord.rskStatus == "NA" || canEditWithoutReverse);
                    this.setIsStatusViewOnly(!this.rsknEditThisStatus);
                    this.rsknEditWithoutReverse = canEditWithoutReverse;
                    if (!userCanEdit || !this.rsknEditThisStatus || (this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.rskRecord.rskWhoResp, this.enums.MODULE_NAME.CA))) {
                        this.setScreenViewOnly();
                    }

                    if (!this.rsknEditThisRecord(this.rskRecord)) {
                        this.setScreenViewOnly();
                    }
                }
                this.enableDisableFields();
                if (this.isViewOnlyUIConfig()) {
                    this.disableValidationIcons(this.adminDrawerView);
                    this.disableValidationIcons(this.generalView);
                    this.disableValidationIcons(this.responseActionView);
                    this.disableValidationIcons(this.containmentActionView);
                    this.disableValidationIcons(this.riskAssessmentView);
                    this.disableValidationIcons(this.popupView);
                }
                if (this.rskRecord && this.rskRecord.rsksn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.rskRecord.rsksn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessCaDis').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(true);
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessCaDis').modal('show');
                                }
                            } else {
                                if (this.notificationService) {
                                    this.notificationService.subscribe("RSK" + this.rskRecord.rsksn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
                this.updateViews();
            });
        });
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for CaType setup, it doesn't update the actual value in CaType object. So we have to manualy update the CaType in domain object */
    updateCaType(scope) {
        let self = scope;
        if (self.userData.isWebAdmin) {
            self.updateCustomElementsValidations(self);
            self.rskType.rsktegoryValidate = self.lookUpUIElementById.rskCategory.validationType;
            self.rskType.defLocValidate = self.lookUpUIElementById.defectLocation.validationType;
            self.rskType.lockCategoryFld = self.lookUpUIElementById.rskCategory.isLocked ? "T" : "F";
            self.rskType.lockDefLocFld = self.lookUpUIElementById.defectLocation.isLocked ? "T" : "F";
            self.rskType.lockProcessFld = self.lookUpUIElementById.processCode.isLocked ? "T" : "F";
            self.rskType.processValidate = self.lookUpUIElementById.processCode.validationType;
            self.rskTypeDomain.recordEdited = true;
            self.rskTypeDomain.saveDataDisable = false;
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView, this.popupView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView, this.popupView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        // this.saveCaType().then(success => {
        //     if (success) {
        this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord);
        this.rskType = this.domain.getRskType();
        this.updateRecordsToElementsRelation();
        let caType = this.rskType.type;
        let typeRev = this.rskType.typeRev;
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let responseActionView = this.getViewWithoutDataSources(this.responseActionView);
        let containmentActionView = this.getViewWithoutDataSources(this.containmentActionView);
        let riskAssessmentView = this.getViewWithoutDataSources(this.riskAssessmentView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let popupView = this.getViewWithoutDataSources(this.popupView);

        let uiLayout = { "generalView": generalView, "responseActionView": responseActionView, "containmentActionView": containmentActionView, "riskAssessmentView": riskAssessmentView, "adminDrawerView": adminDrawerView, "popupView": popupView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     caType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element('#warningMessCaDis').modal('show');
            }
        });
        //     }
        // });
    }

    showStandardText () {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "caType":         this.rskData.rskTypes.type,
            "useCaToStdText": this.rskData.rskTypes.useCaToStdText
        };
        this.rskProcessingService.getStandardText( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.standardTextGridData = data.standardTexts;
                    let params1 = {
                        "standardText": {
                            "appliesToCaDiscrepancy": 'T',
                            "businessUnit":           this.userData.businessUnit,
                            "RStatus":                'A'
                        },
                        "businessUnit": this.userData.businessUnit,
                        "rStatus":      'A'
                    };
                    this.rskProcessingService.getStandardTextList(params1).then(data1 => {
                        if ( data1.message ) {
                            this.$state.go( 'error', { "data": data1.message } );
                        } else {
                            for (let standardText of data1.standardTextList) {
                                if (standardText.appliesToCaDiscrepancy == 'T') {
                                    //Avoid duplicate insertions into the array
                                    if (!this.standardTextGridData.some(e => (
                                        e.messagenum === standardText.shortDesc &&
                                            e.businessUnit === standardText.businessUnit))) {
                                        this.standardTextGridData.push({
                                            "moduleType":             "G",
                                            "messagenum":             standardText.shortDesc,
                                            "standMessMtsn":          standardText.standardTextMtsn,
                                            "attachmentGrp":          standardText.attachmentGrp,
                                            "attachmentGrpTemmplate": standardText.attachmentGrpTemplate,
                                            "businessUnit":           standardText.businessUnit
                                        });
                                    }
                                }
                            }
                        }
                    });
                    // this.domain.setCAList(this.rskListGridData);
                }
            } );
        angular.element( '#standardTextSelect' ).modal( 'show' );
    }

    geStandardTextGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.rskProcessingService.getStandardTextGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            e.component.selectRowsByIndexes( 0 );
            let keys = e.component.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                this.getStandardTextMemo( keys[0] );
            }
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if ( angular.isObject( e ) && angular.isObject( e.selectedRowsData[0] ) ) {
                this.getStandardTextMemo( e.selectedRowsData[0] );
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardTextMemo ( selectedRowData ) {
        $log.info( 'getStandardTextMemo()', angular.toJson( selectedRowData ) );
        let standardTextMemoReqDto = {
            "moduleType":   selectedRowData.moduleType || "RSK",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standMessMtsn || selectedRowData.standardTextMtsn,
            "businessUnit": selectedRowData.businessUnit
        };
        let memoTextPromise = Promise.resolve();
        if ( standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0 ) {
            memoTextPromise = this.rskProcessingService.getMemoText( standardTextMemoReqDto )
                .then( data => {
                    this.standardTextModalValue = data.text;
                } );
        } else {
            this.standardTextModalValue = '';
        }
        this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardTextAttachSettings.moduleType = selectedRowData.moduleType || "RSK";
        this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
        return memoTextPromise;
    }

    appendStandardText() {
        let currentText = angular.copy(this.rskLineItem.descriptionText || "");
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardTextModalValue) {
            angular.element("#appendReplaceModal").modal("show");
        } else if (!this.standardTextModalValue) {
            this.actuallyAppendStandardText('C');
        } else {
            this.actuallyAppendStandardText('R');
        }
    }

    actuallyAppendStandardText (appendOrReplace) {
        let responsePromise = Promise.resolve();
        if ( this.standardTextAttachSettings.attachmentGrp != 0 ) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.discrepancyAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.discrepancyAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp;

            responsePromise = this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    this.rskLineItem.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp = result.data;
                    this.rskLineItem.isAttachmentRevised = 'T';
                } );
        }

        switch (appendOrReplace) {
            case "A":
                this.rskLineItem.descriptionText = ( this.rskLineItem.descriptionText  || '' ) + '\n' + ( this.standardTextModalValue || '' );
                break;
            case "R":
                this.rskLineItem.descriptionText =  ( this.standardTextModalValue || '' );
                break;
            default:
                break;
        }
        this.updateDiscrepancyText();
        return responsePromise;
    }

    getNextDateInRange () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "indexDate":    this.rskRecord.rskExtension ? this.rskRecord.rskExtension : this.dateToFrmtDate(this.rskRecord.rskDateCreat),
            "offset":       this.rskData.rskTypes.defaultContainDays
        };
        this.rskProcessingService.getNextDateInRange( params )
            .then( data => {
                this.rskLineItem.dateContainmentDue = data.nextDateInRange;
                this.formatDate();
            } );
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate () {
        this.rskLineItem.dateContainmentDue = this.rskLineItem.dateContainmentDue ? this.frmtDateToDate( this.rskLineItem.dateContainmentDue ) : null;
    }

    getDefaultContacts () {
        if ( this.rskRecord && this.rskRecord.rskSupplier ) {
            let params = {
                "supplier":     this.rskRecord.rskSupplier,
                "siteCode":     this.isNullOrEmpty( this.rskRecord.siteCode ) ? 'N/A' : this.rskRecord.siteCode,
                "businessUnit": this.rskRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessCaDis' ).modal( 'show' );
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        this.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            this.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    contWithoutSave() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            this.$state.go(this.goingToStateWithoutSaving, {});
            this.domain.setIsCaCreating( false );
            this.domain.setIsCaUpdating( false );
            this.rskLineItem = this.rskProcessingData.rsklineD[this.scope.currentNumber] = jQuery.extend( true, {}, this.rskLineItemOrig );
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a CA
                    if (!this.isFromCaUIConfig && this.rskRecord && this.rskRecord.rsksn && this.domain.getIsCaUpdating() && !this.continueWithoutSaving) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element('#warnOnUnSavedData').modal('show');
                        break;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.riskmanagement" ) || super.getGoingToState().includes( "app.correctiveaction.rsklist" ) ) && this.rskRecord && this.rskRecord.rsksn ) {
                    super.unlockCa( this.rskRecord.rsksn );
                } else {
                    this.updateMemosTextForLetter();
                }
                if ( !super.getGoingToState().includes( "app.riskmanagement" ) ) {
                    this.domain.setCaReturnState(null);
                    this.domain.clearPreviousStateData();
                }
                this.domain.lockedByOther = false;
                if (this.rskRecord) {
                    this.notificationService.unsubscribe("RSK" + this.rskRecord.rsksn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
            case "tip:download":
                if ( this.discrepancyAttachSettings.viewingDoc || this.eraAttachSettings.viewingDoc || this.containmentAttachSettings.viewingDoc || this.riskAssessmentAttachSettings.viewingDoc || this.standardTextAttachSettings.viewingDoc ) {
                    this.discrepancyAttachSettings.viewingDoc = false;
                    this.eraAttachSettings.viewingDoc = false;
                    this.containmentAttachSettings.viewingDoc = false;
                    this.riskAssessmentAttachSettings.viewingDoc = false;
                    this.standardTextAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.rskRecord && this.rskRecord.rsksn > 0 ) {
                    this.saveData( true );
                    super.unlockCa( this.rskRecord.rsksn );
                    if (this.rskRecord) {
                        this.notificationService.unsubscribe("RSK" + this.rskRecord.rsksn + this.userData.businessUnit, this);
                    }
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessCaDis' ).modal( 'show' );
    }

    openCaTypeChangeModal(confirm) {
        if ( confirm ) {
            this.rskTypeListGridConfig = this.getRskTypeListGrid();
            this.rskTypeListGridConfig.onRowClick = ( e ) => {
                if ( gridDoubleClick( e ) ) {
                    this.changeDocumentType();
                }
            };

            this.rskProcessingService.getRskTypeCurrentList("T")
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.rskTypeListGridData = data.rskTypeList;
                        angular.element( '#CaChangeSelect' ).modal( 'show' );
                    }
                } );
        } else {
            let warningMessage = this.vari[0].RSK_TYPE_CHANGE_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.openCaTypeChangeModal(true);
                    }
                });
        }
    }

    changeDocumentType(  ) {
        angular.element( '#CaChangeSelect' ).modal( 'hide' );
        let dataGrid = getGridInstance( this.rskTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        if ( selectedRows.length > 0 ) {
            let caType = selectedRows[0];
            this.domain.setRskType( caType );
            this.rskRecord.rsknumber = this.rskRecord.rsknumber.replace(this.rskRecord.rskType, caType.type);
            this.rskRecord.rskType = caType.type;
            this.rskRecord.typeRev = caType.typeRev;
            this.rskRecord.rskRev = "B";
            this.rskRecord.rskWhoResp = this.userData.loginId;
            this.rskType = this.domain.getRskType();
            super.setHeaderInfo(this.rskRecord, this.parentScope);
            this.saveData(false, true);
        }
    }

    openClosureComments() {
        this.closureCommentsModel = "";
        this.closureAttachmentSettings.attachmentGrp = 0;
        angular.element('#closureCommentModel').modal('show');

        let params = {
            "businessUnit": this.rskLineItem.businessUnit,
            "casn":         this.rskLineItem.rsksn,
            "caLetter":     this.rskLineItem.rskLetter
        };
        this.rskProcessingService.getRskClsLetter( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    if (data && data.rsklineCls) {
                        this.closureAttachmentSettings.attachmentGrp = data.rsklineCls.attachmentGrp;
                        this.closureAttachmentSettings.businessUnit = data.rsklineCls.businessUnit;
                        let params1 = {
                            "moduleType":   "RSK",
                            "rStatus":      "A",
                            "mtsn":         data.rsklineCls.closureMtsn,
                            "businessUnit": data.rsklineCls.businessUnit
                        };
                        if ( params1.mtsn != null && params1.mtsn != 0 ) {
                            this.rskProcessingService.getMemoText(params1).then(data1 => {
                                if ( data1.message ) {
                                    this.$state.go( 'error', { "data": data1.message } );
                                } else {
                                    this.closureCommentsModel = data1.text;
                                }
                            });
                        }
                    }
                }
            } );
    }

    saveClosureComments() {
        angular.element('#closureCommentModel').modal('hide');
        this.rskLineItem.closureComments = this.closureCommentsModel;
        this.rskLineItem.closureCommentsEdited = true;
        this.rskLineItem.clsAttachmentGrp = this.closureAttachmentSettings.attachmentGrp;
        this.saveData();
    }

    cancelClosureComments() {
        this.rskLineItem.closureCommentsEdited = false;
    }

    saveClosureAttachment(attach) {
        this.closureAttachmentSettings.attachmentGrp = attach;
    }



    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.closureCommentsModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigContent() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.standardTextModalValue',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default rskProcessingController;
