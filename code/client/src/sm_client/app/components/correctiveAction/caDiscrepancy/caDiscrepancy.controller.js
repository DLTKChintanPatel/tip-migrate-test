// LINT_TAG 9D4E07D63EBE186B9A5E703D05386254C27A98217337F4C1D763766BB598E719

'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openCa6mPopUp } from '../ca6mPopUp/ca6mPopUp.controller';
import { openCaSupplierRecoveryPopUp } from '../caSupplierRecoveryPopUp/caSupplierRecoveryPopUp.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class caDiscrepancyController extends CorrectiveActionController {
    constructor ( caDiscrepancyService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout, caTypeDomain, messageDialogBoxService, $compile, notificationService ) {
        super( 'caDiscrepancy', dataService, correctiveactiondomain, caDiscrepancyService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile, notificationService );
        this.stateName = $state.current.name;
        this.caDiscrepancyService = caDiscrepancyService;
        this.lookUp = {};
        this.caData = this.domain.getCaData();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caData.caResults;
        this.userData = this.dataService.getUser().getUserData();
        this.standardTextGridContainer = 'standardTextGridContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.scope = {};
        this.location = $location;
        this.scope = {};
        this.caLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';

        this.domain.sName = $state.current.name;

        this.isFromCaUIConfig = false;
        this.setIsStatusViewOnly( false );
        this.canEditThisStatus = false;
        this.domain.defaultContacts = [];
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }

        this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();

        if (this.$state.current.name.includes('catypeuiconfig')) {
            this.isFromCaUIConfig = true;
            this.domain.clear();
            this.caTypeDomain = caTypeDomain;
            this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
            this.caType = this.domain.getCaType();
            // this.caTypeOrig = angular.copy(this.caType);

            $scope.$on('CANCEL_CA_TYPE_CHANGES', () => {
                // this.caTypeDomain.currentSelectedRecord = angular.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeOrig);
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });

            $scope.$on('CA_TYPE_RECORD_CHANGED', () => {
                // this.caTypeOrig = angular.copy(this.caTypeDomain.currentSelectedRecord);
            });

            $scope.$on('CA_TYPE_RECORD_CHANGED_CHILD', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });

            this.setLanguageFromUiConfiguration();
        }

        let self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info( "caDiscrepancy tip:logout" );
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

        $scope.$on( 'CA_RECORD_CHANGED', function () {
            self.domain.clearMemoText();
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            // self.activate();
        } );
        $scope.$on( 'CA_RECORD_SAVE', function () {
            self.saveData();
        } );
        $scope.$on( 'CA_RECORD_PROCESS', function (event, opt) {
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

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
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
        this.userAcceptedAllWarnings = false;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "caTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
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
        let isViewOnly = this.isFromCaUIConfig || this.isViewOnlyUIConfig();
        this.discrepancyAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "CA",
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
            "moduleType":          "CA",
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
            "moduleType":          "CA",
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
            "moduleType":          "CA",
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
            "moduleType":          "CA",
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

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.responseActionView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.containmentActionView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.riskAssessmentView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.popupView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    dataModified () {
        this.domain.setIsCaUpdating( true );
        //Lock the record
        if (this.domain.lockedSn != this.caRecord.casn) {
            super.lockCa(this.caRecord.casn);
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
                "helpdoc_key":             "LETTER"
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
                "helpdoc_key":             "HIGHEST_LETTER"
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
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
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
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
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
                "codePropertyName":        "category",
                "descriptionPropertyName": "categoryDesc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "drawRedBorder":           false,
                "helpdoc_key":             "CATEGORY_CODE"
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
                "helpdoc_key":             "PROCESS_CODE"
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
                "helpdoc_key":             "DEFECT_LOCATION"
            },
            {
                "id":                      "d2ProblemDefined",
                "elementType":             "checkbox",
                "displayLabelID":          "DISCREPANCY_DEFINED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "d2ProblemDefined",
                "ngChangeEventName":       "dataModified",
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
                "disableResize":           this.isFromCaUIConfig || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"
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
                "disableResize":           this.isFromCaUIConfig || this.isViewOnlyUIConfig(),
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
                "disableResize":           this.isFromCaUIConfig || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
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
                "helpdoc_key":             "DATE_CONTAINMENT_DUE"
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
                "helpdoc_key":             "PERFORMED_BY"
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
                "helpdoc_key":             "DATE_COMPLETED"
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
                "helpdoc_key":             "CONTAINMENT_IMPLEMENTED"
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
                "disableResize":           this.isFromCaUIConfig || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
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
                "helpdoc_key":             "COMPLETED_BY"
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
                "helpdoc_key":             "RISK_ASSESSMENT_LEVEL"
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
                "helpdoc_key":             "COMPLETED"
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
                "helpdoc_key":             "DATE_COMPLETED"
            },
        ];

        if (this.isFromCaUIConfig && this.caTypeDomain) {
            [ ...this.generalView,
                ...this.responseActionView,
                ...this.containmentActionView,
                ...this.riskAssessmentView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "caTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    drilldownRevisedBy () {
        if (this.caRecord && this.caLineItem) {
            this.findFormLoaded.infoDrillDown = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caLineItem.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    drilldownERAPerformedBy () {
        if (this.caRecord && this.caLineItem) {
            this.findFormLoaded.infoDrillDown = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caLineItem.eraPerformedBy, this.vari[0].ERA_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    drilldownContainPerformedBy () {
        if (this.caRecord && this.caLineItem) {
            this.findFormLoaded.infoDrillDown = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caLineItem.containPerformedBy, this.vari[0].CONTAINMENT_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    drilldownRiskCompletedBy () {
        if (this.caRecord && this.caLineItem) {
            this.findFormLoaded.infoDrillDown = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caLineItem.riskCompletedBy, this.vari[0].RISK_ASSESSMENT_COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    loadCADiscrepancyData () {
        this.bindDataToScreen();
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            // super.lockCa( this.caRecord.casn );
            super.setHeaderInfo(this.caRecord, this.parentScope);
        }
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen () {
        this.caDiscrepancyData = this.domain.getCaData();
        this.loadContainmentTexts();
        // this.caLineItem = this.caDiscrepancyData.calineD[0];
        this.caLineItem = this.getCALine( 'A' );
        // this.formatDate();
        if ( !this.objectIsEmpty( this.caLineItem ) ) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine().caLetter;
            this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        } else {
            //Create one if no letter exist
            this.scope.currentNumber = -1;
            this.caDiscrepancyData.calineD = [];
            if ( this.caRecord ) {
                this.clickAdd();
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    forcedProcessCode () {
        if ( this.caData.caTypes && this.caData.caTypes.forceProcessDis && this.lookUpUIElementById ) {
            this.lookUpUIElementById.processCode.isReadOnly = true;
            this.caLineItem.processCode = this.caData.caTypes.forceProcessDis;
        }
    }

    isMemberOfContainmentGroup(element) {
        return element && this.containmentActionView && this.containmentActionView.find(e => e.id == element.id);
    }

    /** Disable and enable field based on CA type */
    setElementState ( element, readOnlyValue, validateValue, forceRequired, editWoRevValue ) {
        const readOnlyNonContainmentField = (!this.isMemberOfContainmentGroup(element)) && this.hasEditAccessForContainmentOnly();
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() ) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = readOnlyNonContainmentField || !( (this.canEditThisStatus && this.caRecord.caStatus.match(/^(NEW|NA)$/) ) || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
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
        let caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
        if (caType) {
            caType.typeStyle === 'T' ? this.lookUpUIElementById.descriptionText.displayLabelID = "D2_DISCREPANCY_DESCRIPTION" : this.lookUpUIElementById.descriptionText.displayLabelID = "DISCREPANCY_DESCRIPTION";

            this.setElementState( "descriptionText", "F", "O", caType.mustEnterDiscrepancyDesc == "P" ? "T" : "F", this.caType.editDiscDescOnDiscrepTab );
            this.setElementState( "d2ProblemDefined", "F", this.caType.typeStyle == "T" ? "O" : "D", "F" );
            this.setElementState( "dateContainmentDue", this.caPwadmin.allowDateContainEdit == "F" ? "T" : "F", "O", "F" );
            this.setElementState( "caCategory", caType.lockCategoryFld, caType.categoryValidate, caType.fillCatNew, this.caType.editCatOnDiscrepTab );
            this.setElementState( "processCode", caType.lockProcessFld, caType.processValidate, caType.fillPcNew, this.caType.editProcessOnDiscrepTab );
            this.setElementState( "defectLocation", caType.lockDefLocFld, caType.defLocValidate, "F", this.caType.editDefLocOnDiscrepTab );
            if ( caType.containment === 'T' ) {
                this.setElementState( "containmentText", "F", "O", caType.mustEnterContainmentText );
            }
            if ( caType.useRiskAssessment === 'T' ) {
                this.setElementState( "riskAssessmentLevel", this.caPwadmin.allowEditRiskAssessment == "F" ? "T" : "F", "O", "T" );
                this.setElementState( "riskCompleted", this.caPwadmin.allowEditRiskAssessment == "F" ? "T" : "F", "O", "T" );
            }
            setTimeout(() =>{
                $('#descriptionText').attr('contenteditable', !this.lookUpUIElementById["descriptionText"].isReadOnly);
                $('#containmentText').attr('contenteditable', !this.lookUpUIElementById["containmentText"].isReadOnly);
            });
        }
        if (this.isFromCaUIConfig) {
            // if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAfrmCaType416)) {
            //     if (!super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAfrmCaType416)) {
            this.lookUpUIElementById["eraImplemented"].isReadOnly = true;
            this.lookUpUIElementById["containImplemented"].isReadOnly = true;
            //     }
            // }
        }
        this.setElementState( "eraText", "F", "O", "F" );
        this.setElementState( "riskAssessmentText", this.caPwadmin.allowEditRiskAssessment == "F" ? "T" : "F", "O", "F" );
        //set containment element state - due to allowFullAccessDiscrep pwadmin param
        if (this.domain.userHasEditAccess && this.hasEditAccessForContainmentOnly() && this.domain.relatedCaTypeAllowsEdit) {
            this.setContainmentFieldsEditable();
        }
        setTimeout(() =>{
            $('#eraText').attr('contenteditable', !this.lookUpUIElementById["eraText"].isReadOnly);
            $('#riskAssessmentText').attr('contenteditable', !this.lookUpUIElementById["riskAssessmentText"].isReadOnly);
        });

        //TODO - Handle all elements in screen in proper way, not just Date Containment Due
        if (!this.lookUpUIElementById.dateContainmentDue.isReadOnly) {
            if (this.caRecord && (this.caRecord.caStatus != 'NEW' || this.caLineItem.containImplemented == 'T')) {
                this.lookUpUIElementById.dateContainmentDue.isReadOnly = true;
            }
        }
    }

    hasEditAccessForContainmentOnly() {
        const caType = this.domain.getCaType();
        return caType && caType.containment == 'T' &&  this.caPwadmin.allowFullAccessDiscrep == "F";
    }

    populateCodes () {
        this.caLineItem.caCategoryCode = [];
        if ( this.caDiscrepancyData.gcategories ) {
            this.caLineItem.caCategoryCode = this.caDiscrepancyData.gcategories;
            this.caLineItem.caCategoryCode.sort((a, b) => (a.category > b.category) ? 1 : -1);
        }
        this.caLineItem.caProcessCode = [];
        if ( this.caDiscrepancyData.caProcessCodes ) {
            this.caLineItem.caProcessCode = this.caDiscrepancyData.caProcessCodes;
            this.caLineItem.caProcessCode.sort((a, b) => (a.processCode > b.processCode) ? 1 : -1);
        }
        this.caLineItem.caLocationCode = [];
        if ( this.caDiscrepancyData.caDefectLocation ) {
            this.caLineItem.caLocationCode = this.caDiscrepancyData.caDefectLocation;
            this.caLineItem.caLocationCode.sort((a, b) => (a.defectLocation > b.defectLocation) ? 1 : -1);
        }

        var i = 0;
        this.caLineItem.riskAssessmentList = [];
        if ( this.caDiscrepancyData.riskAssessmentLevels ) {
            for ( i = 0; i < this.caDiscrepancyData.riskAssessmentLevels.length; i++ ) {
                this.caLineItem.riskAssessmentList.push({
                    "id":          this.caDiscrepancyData.riskAssessmentLevels[i].riskAssessmentLevel,
                    "description": this.caDiscrepancyData.riskAssessmentLevels[i].riskAssessmentDescription
                });
            }
            this.caLineItem.riskAssessmentList.sort((a, b) => (a.id > b.id) ? 1 : -1);
        }
    }

    saveData ( cleanup, riskAssesment ) {
        if (!this.caRecord) {
            return this.$q.resolve(false);
        }
        let promise;
        if (this.caLineItem.riskInitiated) {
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
                    this.saveCustomElementsData(this.caLineItem.caLetter);

                    let calineDList = angular.copy( this.caDiscrepancyData.calineD );
                    for ( var i = 0; i < calineDList.length; i++ ) {
                        calineDList[i].dateContainmentDue = this.dateToFrmtDate( calineDList[i].dateContainmentDue );
                    }

                    this.domain.clearMemoText();

                    let params = {
                        "caLineDList":  calineDList,
                        "casn":         this.caRecord.casn,
                        "businessUnit": this.userData.businessUnit,
                        "loginId":      this.userData.loginId,
                        "correct":      {
                            ...angular.copy(this.caRecord),
                            "nextEscDate": this.dateToFrmtDate(this.caRecord.nextEscDate)
                        },
                        "userAcceptedAllWarnings": this.userAcceptedAllWarnings,
                        "currentLetter":           this.getLetterFromNumber(this.scope.currentNumber)
                    };

                    params.riskInitiated = this.caLineItem.riskInitiated ? true : false;
                    super.formatDatesDB(params.correct);

                    if ( cleanup ) {
                        super.saveAndCleanup( params, cleanup );
                        resolve(true);
                    } else {
                        return this.caDiscrepancyService.saveCaDiscrepancy( params )
                            .then( data => {
                                $log.info( 'Received: ', data );
                                let message = data.message;
                                if ( message ) {
                                    if ( message.indexOf( "exception" ) >= 0 ) {
                                        this.warningMessage = message;
                                    } else {
                                        this.warningMessage = this.vari[0][message];
                                    }
                                    if (this.IsJsonString(message)) {
                                        this.handleLookUpWarningMessages(message);
                                    } else {
                                        angular.element( '#warningMessCaDis' ).modal( 'show' );
                                    }
                                    resolve(false);
                                } else {
                                    if (data.caLineCls) {
                                        this.domain.caData.caClosure = data.caLineCls;
                                    }
                                    if (!this.caLineItem.riskInitiated) {
                                        this.caDiscrepancyData.calineD = data.caLineDList;
                                        this.loadContainmentTexts();
                                        this.caLineItem = this.getCALine( this.getLetterFromNumber( this.scope.currentNumber ) );
                                        this.updateViewsSave();
                                    } else {
                                        if (data.correct) {
                                            this.caRecord = this.caData.caResults = angular.copy(data.correct);
                                            super.setHeaderInfo(this.caRecord, this.parentScope);
                                            this.domain.setCaRecord(this.caRecord);
                                            this.domain.setSelectedListRow(this.caRecord);
                                            this.domain.caData.caResults = this.caRecord;
                                            this.domain.setIsCaUpdating(false);
                                            this.$state.go( "app.correctiveaction.caidentification", { } );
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
            if (this.caLineItem.riskInitiated) {
                let warningMessage = this.vari[0].SELECT_NEW_CA_FROM_RISK;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.openCaTypeChangeModal();
                            resolve(false);
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            delete this.caLineItem.riskInitiated;
                            resolve(true);
                        }
                    });
            } else {
                resolve(true);
            }
        });
    }

    allowPrevious() {
        if (this.scope.currentNumber > 0) {
            return true;
        }
        return false;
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
                self.caLineItem = self.getCALine( self.getLetterFromNumber( self.scope.currentNumber ) );
                self.updateViews();
            }
        } );
    }

    allowNext() {
        if (this.scope.currentNumber < this.getNumberFromLetter( this.scope.letterHighest )) {
            return true;
        }
        return false;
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
                self.caLineItem = self.getCALine( self.getLetterFromNumber( self.scope.currentNumber ) );
                self.updateViews();
            }
        } );
    }

    allowFirst() {
        if (this.scope.currentNumber > 0) {
            return true;
        }
        return false;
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
                self.caLineItem = self.getCALine( self.getLetterFromNumber( self.scope.currentNumber ) );
                self.updateViews();
            }
        } );
    }

    allowLast() {
        if (this.scope.currentNumber < this.getNumberFromLetter( this.scope.letterHighest )) {
            return true;
        }
        return false;
    }

    clickLast () {
        $log.info( 'clickLast' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        this.scope.currentNumber = this.getNumberFromLetter( this.scope.letterHighest );
        this.caLineItem = this.getCALine( this.scope.letterHighest );
        this.updateViews();
    }

    clickAdd () {
        $log.info( 'clickAdd' );
        if ( this.scope.letterHighest === 'ZZ' ) {
            this.warningMessage = 'You have already created the maximum number of CA Lines. Please delete one and try again.';
            angular.element( '#warningMessCaDis' ).modal( 'show' );
            return;
        }
        this.getNextDateInRange().then(date => {
            this.saveData(false, true).then( (flag) => {
                if (flag) {
                    this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter( this.scope.letterHighest ) + 1 : 0;
                    this.caLineItem =
                    {
                        "casn":                       this.caRecord.casn,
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
                        "dateContainmentDue":         date,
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

                    this.updateDateContainmentDueInGridList(date);

                    if (this.shouldLoadDefaultDiscrepancyText()) {
                        this.handleCaDiscrepancyLineLoad();
                        this.handleDefaultDiscrepanyDesc(this.caType.caTypeExt).then(()=>{
                            this.userAcceptedAllWarnings = true;
                            this.saveData().then(() => {
                                this.userAcceptedAllWarnings = false;
                            });
                        });
                    } else {
                        this.handleCaDiscrepancyLineLoad();
                        this.userAcceptedAllWarnings = true;
                        this.saveData().then(() => {
                            this.userAcceptedAllWarnings = false;
                        });
                    }
                }
            } );
        });
    }

    handleCaDiscrepancyLineLoad () {
        this.caDiscrepancyData.calineD.push( this.caLineItem );
        this.scope.letterHighest = this.caLineItem.caLetter;
        this.updateViews();
    }

    shouldLoadDefaultDiscrepancyText () {
        return this.caType.caTypeExt && this.caType.caTypeExt.discrepancyDesc && ((!this.isNullOrEmpty(this.caData.caResults.modLinkSn) && (!this.caData.caResults.discrepMtsn || this.caData.caResults.discrepMtsn == 0)) || this.isNullOrEmpty(this.caData.caResults.modLinkSn));
    }

    handleDefaultDiscrepanyDesc (caTypeExt) {
        return this.getDefaultDiscrepanyDescData(caTypeExt.discrepancyDesc, caTypeExt.discrepancyDescTable).then(      (discrepancyDescData)=>{
            this.caLineItem.discrepMtsn = discrepancyDescData.standMessMtsn || discrepancyDescData.standardTextMtsn;
            this.caLineItem.discrepModuleType = discrepancyDescData.moduleType || "CA";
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
            "caType":         this.caData.caTypes.type,
            "useCaToStdText": this.caData.caTypes.useCaToStdText,
            "messagenum":     discrepancyDesc
        };

        return this.caDiscrepancyService.getStandardText( params )
            .then( data => {
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return {};
                } else {
                    return { ...data.standardTexts[0], "moduleType": "CA" } || {};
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

        return this.caDiscrepancyService.getStandardTextList( params )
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
        const index = this.getCALineIndex( this.getHighestCALine().caLetter );
        this.caDiscrepancyData.calineD.splice( index, 1 );
        this.scope.currentNumber--;
        this.caLineItem = this.getCALine( this.getLetterFromNumber( this.scope.currentNumber ) );
        this.scope.letterHighest = this.getHighestCALine().caLetter ? this.getHighestCALine().caLetter : '';
        this.updateViews();
        this.saveData(false, true);
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.domain.clearMemoText();
        this.caLineItem = this.caDiscrepancyData.calineD[this.scope.currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig );
        this.updateViews();
    }

    getCALine ( currentLetter ) {
        this.resetMemoTextFlags();
        if ( currentLetter != '' ) {
            if ( this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0 ) {
                for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
                    if ( this.caDiscrepancyData.calineD[i].caLetter === currentLetter ) {
                        return this.caDiscrepancyData.calineD[i];
                    }
                }
            }
        }
        return {};
    }

    getCALineIndex ( currentLetter ) {
        if ( this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0 ) {
            for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
                if ( this.caDiscrepancyData.calineD[i].caLetter === currentLetter ) {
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
        if ( this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0 ) {
            let largestCALineIndex = 0;
            for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
                if ( this.getNumberFromLetter( this.caDiscrepancyData.calineD[i].caLetter ) > this.getNumberFromLetter( this.caDiscrepancyData.calineD[largestCALineIndex].caLetter ) ) {
                    largestCALineIndex = i;
                }
            }
            return this.caDiscrepancyData.calineD[largestCALineIndex];
        }
        return {};
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        this.loadCustomElementsData(this.caLineItem.caLetter);
        this.forcedProcessCode();
        this.formatDate();
        this.populateCodes();
        this.discrepancyAttachSettings.attachmentGrp = this.caLineItem.attachmentGrp;
        this.eraAttachSettings.attachmentGrp = this.caLineItem.eraAttachmentGrp;
        this.containmentAttachSettings.attachmentGrp = this.caLineItem.containAttachmentGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.caLineItem.riskAttachmentGrp;
        this.assingViewDataSources( this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView, this.popupView );
        this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        this.timeout(() => {
            this.loadMemoTextForLetter( this.caLineItem );
        }, 100);
        this.userAcceptedAllWarnings = false;
    }

    updateViewsSave () {
        $log.info( 'updateViews' );
        this.domain.setIsCaCreating( false );
        this.domain.setIsCaUpdating( false );
        if (this.domain.getCaRecord() && this.domain.getCaRecord().casn && !this.domain.lockedByOther) {
            this.unlockCa(this.domain.getCaRecord().casn);
        }
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        this.forcedProcessCode();
        this.formatDate();
        this.populateCodes();
        this.discrepancyAttachSettings.attachmentGrp = this.caLineItem.attachmentGrp;
        this.eraAttachSettings.attachmentGrp = this.caLineItem.eraAttachmentGrp;
        this.containmentAttachSettings.attachmentGrp = this.caLineItem.containAttachmentGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.caLineItem.riskAttachmentGrp;
        this.assingViewDataSources( this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView, this.popupView );
        // this.loadMemoTextForLetter( this.caLineItem );
    }

    updateMemosTextForLetter () {
        if ( this.caLineItem.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.discrepMtsn, this.caLineItem.descriptionText );
        }

        if ( this.caLineItem.isEraTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.eraMtsn, this.caLineItem.eraText );
        }

        if ( this.caLineItem.isContainTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.containMtsn, this.caLineItem.containmentText );
        }

        if ( this.caLineItem.isRiskTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.riskMtsn, this.caLineItem.riskAssessmentText );
        }
    }

    loadContainmentTexts () {
        if (this.caDiscrepancyData.calineD) {
            for (let item of this.caDiscrepancyData.calineD) {
                let containmentMemoReqDto = {
                    "moduleType":   "CA",
                    "rStatus":      "A",
                    "mtsn":         item.containMtsn,
                    "businessUnit": this.userData.businessUnit
                };

                if (containmentMemoReqDto.mtsn != null && containmentMemoReqDto.mtsn != 0) {
                    let coMemoText = this.domain.getMemoText(containmentMemoReqDto.mtsn);

                    if (coMemoText != null) {
                        item.containmentText = coMemoText;
                    } else {
                        this.caDiscrepancyService.getMemoText(containmentMemoReqDto)
                            .then(data => {
                                item.containmentText = data.text;
                                this.domain.setMemoText(containmentMemoReqDto.mtsn, data.text);
                            });
                    }
                } else {
                    this.caLineItem.containmentText = '';
                }
            }
        }
    }

    loadMemoTextForLetter ( caLineItem ) {
        let descriptionMemoReqDto = {
            "moduleType":   caLineItem.discrepModuleType || "CA",
            "rStatus":      "A",
            "mtsn":         caLineItem.discrepMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            let deMemoText = this.domain.getMemoText( descriptionMemoReqDto.mtsn );

            if ( deMemoText != null ) {
                this.caLineItem.descriptionText = deMemoText;
            } else {
                this.caDiscrepancyService.getMemoText( descriptionMemoReqDto )
                    .then( data => {
                        this.caLineItem.descriptionText = data.text;
                        this.domain.setMemoText( descriptionMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.descriptionText = "";
            this.domain.setMemoText( 0, "" );
        }

        let eraMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem.eraMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( eraMemoReqDto.mtsn != null && eraMemoReqDto.mtsn != 0 ) {
            let erMemoText = this.domain.getMemoText( eraMemoReqDto.mtsn );

            if ( erMemoText != null ) {
                this.caLineItem.eraText = erMemoText;
            } else {
                this.caDiscrepancyService.getMemoText( eraMemoReqDto )
                    .then( data => {
                        this.caLineItem.eraText = data.text;
                        this.domain.setMemoText( eraMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.eraText = '';
        }

        let containmentMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem.containMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( containmentMemoReqDto.mtsn != null && containmentMemoReqDto.mtsn != 0 ) {
            let coMemoText = this.domain.getMemoText( containmentMemoReqDto.mtsn );

            if ( coMemoText != null ) {
                this.caLineItem.containmentText = coMemoText;
            } else {
                this.caDiscrepancyService.getMemoText( containmentMemoReqDto )
                    .then( data => {
                        this.caLineItem.containmentText = data.text;
                        this.domain.setMemoText( containmentMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.containmentText = '';
        }

        let riskAssessmentMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem.riskMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( riskAssessmentMemoReqDto.mtsn != null && riskAssessmentMemoReqDto.mtsn != 0 ) {
            let riMemoText = this.domain.getMemoText( riskAssessmentMemoReqDto.mtsn );

            if ( riMemoText != null ) {
                this.caLineItem.riskAssessmentText = riMemoText;
            } else {
                this.caDiscrepancyService.getMemoText( riskAssessmentMemoReqDto )
                    .then( data => {
                        this.caLineItem.riskAssessmentText = data.text;
                        this.domain.setMemoText( riskAssessmentMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.riskAssessmentText = '';
        }
    }

    saveDiscrepancyAttachments ( attachmentGrp ) {
        this.caLineItem.attachmentGrp = attachmentGrp;
        this.caLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    saveEraAttachments ( attachmentGrp ) {
        this.caLineItem.eraAttachmentGrp = attachmentGrp;
        this.caLineItem.isEraAttachmentRevised = 'T';
        this.dataModified();
    }

    saveContainmentAttachments ( attachmentGrp ) {
        this.caLineItem.containAttachmentGrp = attachmentGrp;
        this.caLineItem.isContainAttachmentRevised = 'T';
        this.dataModified();
    }

    saveRiskAssessmentAttachments ( attachmentGrp ) {
        this.caLineItem.riskAttachmentGrp = attachmentGrp;
        this.caLineItem.isRiskAttachmentRevised = 'T';
        this.dataModified();
    }

    setResetEra () {
        let today = new Date();
        this.caLineItem.eraImplemented === 'T' ? this.caLineItem.dateEraComplete = this.dateToFrmtDate( today ) : this.caLineItem.dateEraComplete = null;
        this.caLineItem.eraImplemented === 'T' ? this.caLineItem.eraPerformedBy = this.userData.loginId : this.caLineItem.eraPerformedBy = null;
        this.dataModified();
    }

    setResetContainment () {
        console.log( "setResetContainment" );
        let today = new Date();
        this.caLineItem.containImplemented === 'T' ? this.caLineItem.dateContainComplete = this.dateToFrmtDate( today ) : this.caLineItem.dateContainComplete = null;
        this.caLineItem.containImplemented === 'T' ? this.caLineItem.containPerformedBy = this.userData.loginId : this.caLineItem.containPerformedBy = null;
        this.dataModified();
        if ( this.caRecord && this.caLineItem.containImplemented == 'F' && this.caRecord.caStatus == 'NEW' ) {
            this.lookUpUIElementById.dateContainmentDue.isReadOnly = false;
        } else if ( this.caRecord ) {
            this.lookUpUIElementById.dateContainmentDue.isReadOnly = true;
        }
    }

    setResetRiskAssessment () {
        console.log( "setResetRiskAssessment" );
        this.caLineItem.riskInitiated = false;
        let today = new Date();
        this.caLineItem.riskCompleted === 'T' ? this.caLineItem.dateRiskCompleted = this.dateToFrmtDate( today ) : this.caLineItem.dateRiskCompleted = null;
        this.caLineItem.riskCompleted === 'T' ? this.caLineItem.riskCompletedBy = this.userData.loginId : this.caLineItem.riskCompletedBy = null;
        if (this.caLineItem.riskCompleted === 'T' && this.caRecord.caRev === "A") {
            this.caLineItem.riskInitiated = true;
        }
        this.dataModified();
    }

    updateDiscrepancyText () {
        console.log( "updateDiscrepancyText" );
        this.caLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    updateEraText () {
        this.caLineItem.isEraTextRevised = 'T';
        this.dataModified();
    }

    updateContainmentText () {
        this.caLineItem.isContainTextRevised = 'T';
        this.dataModified();
    }

    updateRiskAssessmentText () {
        this.caLineItem.isRiskTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.caDiscrepancyData.calineD ) {
            for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
                this.caDiscrepancyData.calineD[i].isTextRevised = 'F';
                this.caDiscrepancyData.calineD[i].isEraTextRevised = 'F';
                this.caDiscrepancyData.calineD[i].isContainTextRevised = 'F';
                this.caDiscrepancyData.calineD[i].isRiskTextRevised = 'F';
                this.caDiscrepancyData.calineD[i].isAttachmentRevised = 'F';
                this.caDiscrepancyData.calineD[i].isEraAttachmentRevised = 'F';
                this.caDiscrepancyData.calineD[i].isContainAttachmentRevised = 'F';
                this.caDiscrepancyData.calineD[i].isRiskAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly (allowProcess) {
        this.setIsStatusViewOnly( true, allowProcess );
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

    setContainmentFieldsEditable() {
        const combinedArrayOfAllSection = [ this.containmentActionView ];
        super.restoreScreenViewable( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled, allowProcess ) {
        disabled = disabled || !this.domain.relatedCaTypeAllowsEdit;
        this.isStatusViewOnly = disabled;
        disabled = !allowProcess && disabled;
        if (this.caRecord && this.caRecord.caStatus != "NEW" || this.domain.getCaPwadmin().allowProcNew !== "T") {
            disabled = true;
        }
        this.domain.setProcessEnabled( !disabled );
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly || super.objectIsEmpty( this.caRecord );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( this.isFromCaUIConfig == false ) {
            if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.CAtsDiscrepancy336 ) ) {
                if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.CAtsDiscrepancy336 ) ) {
                    if (this.hasEditAccessForContainmentOnly()) {
                        this.setScreenViewOnly( true );
                        this.setContainmentFieldsEditable();
                    }
                    this.setIsStatusViewOnly( false );
                    this.domain.userHasEditAccess = true;
                } else {
                    this.setScreenViewOnly();
                }
            } else {
                this.setScreenViewOnly();
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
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
            "moduleType":   "CA",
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
                this.caDiscrepancyService.getMemoText( descriptionMemoReqDto )
                    .then( data => {
                        if ( data && data.text !== null && data.text !== "" ) {
                            caLineItem.descriptionText = data.text;
                            this.domain.setMemoText( descriptionMemoReqDto.mtsn, data.text );
                        }
                        deferred.resolve( [] );
                    } );
            }
        } else {
            this.caLineItem.descriptionText = "";
            this.domain.setMemoText( 0, "" );
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    // Need memos loaded so we can do validation correctly
    preloadAllMemos () {
        var deferred = this.$q.defer();
        var promiseList = [];
        for ( let i = 0; i < this.caDiscrepancyData.calineD.length;i++ ) {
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
        if ( lineIndex > -1 && this.caDiscrepancyData.calineD.length > lineIndex ) {
            let promise1 = this.loadDescMemoTextForLetter( this.caDiscrepancyData.calineD[lineIndex] );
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
                let promise2 = this.loadCustomElementsDataForValidation(this.caDiscrepancyData.calineD);
                Promise.all( [ promise1, promise2 ] ).then( () => {
                    if ( self.validateCaLines() ) {
                        this.acceptedDescFailLetterList = [];
                        self.processToWCA(reassignTo);
                    } else {
                        this.loadMemoTextForLetter( self.caLineItem );
                    }
                    deferred.resolve([]);
                });
            } else
                deferred.resolve([]);
        } );
        return deferred.promise;
    }

    addWarningMessageToList(message) {
        if (message) {
            if (this.warningMessage) {
                this.warningMessage = this.warningMessage + '\n\n' + message;
            } else {
                this.warningMessage = message;
            }
        }
    }

    validateCaLines () {
        let self = this;
        self.warningMessage = '';
        self.warningYesNoMessage = '';
        let caType = self.caData.caTypes;
        for ( let i = 0; i < self.caDiscrepancyData.calineD.length; i++ ) {
            if ( self.lookUpUIElementById.containmentText.isRequired && (self.isZeroNullOrEmpty( this.stripTagsAndWhitespaceFromHTML(self.caDiscrepancyData.calineD[i].containmentText) ) && self.isZeroNullOrEmpty(this.stripTagsAndWhitespaceFromHTML(self.caLineItem.containmentText)))) {
            // if(self.lookUpUIElementById["containmentText"].isRequired && self.isZeroNullOrEmpty(self.caLineItem.containmentText)){
                self.addWarningMessageToList(self.vari[0].WARN_CONTAINMENT_REQUIRED + ": " + self.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( self.lookUpUIElementById.riskAssessmentLevel.isRequired && self.isZeroNullOrEmpty( self.caDiscrepancyData.calineD[i].riskAssessmentLevel ) ) {
                self.addWarningMessageToList(self.vari[0].WARN_RISK_ASSESSMENT_LEVEL_REQUIRED + ": " + self.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( self.caDiscrepancyData.calineD[i].riskCompleted === 'F' && caType.useRiskAssessment === 'T' ) {
                self.addWarningMessageToList(self.vari[0].WARN_RISK_ASSESSMENT_COMPLETE_LETTER + ": " + self.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( self.caDiscrepancyData.calineD[i].containImplemented === 'F' && caType.containment === 'T' ) {
                self.addWarningMessageToList(self.vari[0].WARN_CONTAINMENT_IMPLEMENTED_LETTER + ": " + self.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( self.caDiscrepancyData.calineD[i].eraImplemented === 'F' && caType.emergencyResponse === 'T' ) {
                self.addWarningMessageToList(self.vari[0].WARN_ERA_IMPLEMENTED_LETTER  + ": " + self.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( self.caDiscrepancyData.calineD[i].d2ProblemDefined === 'F' && caType.typeStyle === 'T' ) {
                self.addWarningMessageToList(self.vari[0].WARN_D2_PROBLEM_DEFINED_LETTER  + ": " + self.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( !self.caDiscrepancyData.calineD[i].caCategory && self.lookUpUIElementById.caCategory.isRequired ) {
                self.addWarningMessageToList(self.vari[0].CATEGORY_CODE_REQUIRED + ": " + self.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( !self.caDiscrepancyData.calineD[i].processCode && self.lookUpUIElementById.processCode.isRequired ) {
                self.addWarningMessageToList(self.vari[0].PROCESS_CODE_REQUIRED + ": " + self.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( !self.caDiscrepancyData.calineD[i].defectLocation && self.lookUpUIElementById.defectLocation.isRequired ) {
                self.addWarningMessageToList(self.vari[0].DEFECT_LOC_REQUIRED + ": " + self.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( !this.stripTagsAndWhitespaceFromHTML(self.caDiscrepancyData.calineD[i].descriptionText) && caType.mustEnterDiscrepancyDesc == "P" ) {
                self.addWarningMessageToList(self.vari[0].CA_DESC_REQUIRED + ": " + self.caDiscrepancyData.calineD[i].caLetter);
            }
            self.validData = true;
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            self.generalView.forEach(function (element) {
                self.addWarningMessageToList(self.isCustomElementValidReturn(element, self.caDiscrepancyData.calineD[i].caLetter));
            });
            self.responseActionView.forEach(function (element) {
                self.addWarningMessageToList(self.isCustomElementValidReturn(element, self.caDiscrepancyData.calineD[i].caLetter));
            });
            self.containmentActionView.forEach(function (element) {
                self.addWarningMessageToList(self.isCustomElementValidReturn(element, self.caDiscrepancyData.calineD[i].caLetter));
            });
            self.riskAssessmentView.forEach(function (element) {
                self.addWarningMessageToList(self.isCustomElementValidReturn(element, self.caDiscrepancyData.calineD[i].caLetter));
            });
            self.popupView.forEach(function (element) {
                self.addWarningMessageToList(self.isCustomElementValidReturn(element, self.caDiscrepancyData.calineD[i].caLetter));
            });
            if (!self.validData) {
                //TODO - Navigate to letter where error is occurred
                // self.loadCustomElementsData(self.caLineItem.caLetter);
                // self.checkModifyNcline();
                // self.checkViewUpdate();
            }
            /* Custom Element validation ends */
            // self.caDescTextContinue = false;
        }
        if ( self.warningMessage && self.warningMessage.length > 0) {
            angular.element( '#warningMessCaDis' ).modal( 'show' );
            self.cascope.$apply(function () {
                self.warningMessage = self.warningMessage + "";
            });
            return false;
        }

        for ( let i = 0; i < self.caDiscrepancyData.calineD.length; i++ ) {
            if ( !this.stripTagsAndWhitespaceFromHTML(self.caDiscrepancyData.calineD[i].descriptionText) && caType.mustEnterDiscrepancyDesc == "M" && (!self.acceptedDescFailLetterList || !(self.acceptedDescFailLetterList.indexOf(self.caDiscrepancyData.calineD[i].caLetter) > -1))) {
                self.warningYesNoMessage = self.vari[0].CA_DESC_EMPTY_YES_NO;
                self.warningYesNoMessage = self.warningYesNoMessage.replace("%1%", self.caDiscrepancyData.calineD[i].caLetter);
                self.descValidFailedLetter = self.caDiscrepancyData.calineD[i].caLetter;
            }
            if (self.warningYesNoMessage) {
                break;
            }
        }

        if (self.warningYesNoMessage && self.warningYesNoMessage.length > 0) {
            angular.element( '#warningMessCaDisYesNo' ).modal( 'show' );
            self.cascope.$apply(function () {
                self.warningYesNoMessage = self.warningYesNoMessage + "";
            });
            return false;
        }
        return true;
    }

    clickWarningYes() {
        switch (this.warningYesNoMessage) {
            case this.vari[0].CA_DESC_EMPTY_YES_NO.replace("%1%", this.descValidFailedLetter):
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
            "currentState": this.caRecord.caStatus,
            "casn":         this.caRecord.casn,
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
                this.caData.caResults = data.caRecord;
                this.caData.calineCaCo = data.calineCaCo;
                this.domain.currentGridResults[this.domain.currentCaRecordIndex] = this.caData.caResults;
                this.domain.setSelectedListRow(this.caData.caResults);
                super.setHeaderInfo( data.caRecord, this.parentScope );
                if (this.objectIsEmpty(this.userData.menuAccessMap.CAtsCauseCorrect336) || this.userData.menuAccessMap.CAtsCauseCorrect336 == 'N') {
                    this.$state.go( this.$state.current.name, {}, { "reload": this.$state.current.name } );
                } else {
                    this.$state.go( 'app.correctiveaction.cacausecorrectiveaction', params );
                }
            }
        } );
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let caType = this.caRecord ? this.caRecord.caType : (this.domain.getCaType() ? this.domain.getCaType().type : null);
            let caTypeRev = this.caRecord ? this.caRecord.typeRev : (this.domain.getCaType() ? this.domain.getCaType().typeRev : null);
            let caTypeBusinessUnit = this.domain.getCaType() ? this.domain.getCaType().businessUnit : null;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     caType,
                "typeRev":      caTypeRev,
                "businessUnit": caTypeBusinessUnit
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
                } else if (this.caRecord) {
                    if (!this.caRecord.caStatus.match(/^(NEW|NA)$/)) {
                        this.setScreenViewOnly();
                    }
                    // rjw: following NC pattern as we will be layering in other things like edit without reversing soon
                    let userCanEdit = (this.domain.userHasEditAccess && this.caRecord && this.caRecord.caStatus && (this.domain.getIsCaCreating() || !this.caData.recordAlreadyLocked) && this.domain.relatedCaTypeAllowsEdit);
                    let canEditWithoutReverse = this.caRecord.caStatus != 'VD' && ((this.caRecord.caStatus != 'CLS' && this.domain.getCaPwadmin().alwEditWoRev == 'T') ||
                                                (this.caRecord.caStatus == 'CLS' && this.domain.getCaPwadmin().alwEditWoRevCls == 'T'));
                    this.canEditThisStatus = userCanEdit && (this.caRecord.caStatus == "NEW" || this.caRecord.caStatus == "NA" || canEditWithoutReverse);
                    this.setIsStatusViewOnly(!this.canEditThisStatus || this.hasEditAccessForContainmentOnly(), this.canEditThisStatus);
                    this.canEditWithoutReverse = canEditWithoutReverse;
                    if (!userCanEdit || !this.canEditThisStatus) {
                        this.setScreenViewOnly();
                    } else if (this.userData.restrictSupplier) {
                        this.isValidUserForSupplierSite(this.caRecord.caSupplier, this.caRecord.siteCode, this.userData.businessUnitObj.activateSupplierBySiteCode, this.caRecord.caWhoResp,
                            this.userData.businessUnit, this.enums.MODULE_NAME.CA, this.userData.loginId).then(data => {
                            if (!data) {
                                this.setScreenViewOnly();
                            }
                        });
                    }

                    if (!this.canEditThisRecord(this.caRecord)) {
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
                if (this.caRecord && this.caRecord.casn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.caRecord.casn).then( data => {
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
                                    this.notificationService.subscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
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
        if (self.userData.isWebAdmin && self.caTypeDomain && !self.caTypeDomain.isScreenReadOnly) {
            self.updateCustomElementsValidations(self);
            self.caType.categoryValidate = self.lookUpUIElementById.caCategory.validationType;
            self.caType.defLocValidate = self.lookUpUIElementById.defectLocation.validationType;
            self.caType.lockCategoryFld = self.lookUpUIElementById.caCategory.isLocked ? "T" : "F";
            self.caType.lockDefLocFld = self.lookUpUIElementById.defectLocation.isLocked ? "T" : "F";
            self.caType.lockProcessFld = self.lookUpUIElementById.processCode.isLocked ? "T" : "F";
            self.caType.processValidate = self.lookUpUIElementById.processCode.validationType;
            self.caTypeDomain.recordEdited = true;
            self.caTypeDomain.saveDataDisable = false;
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
        this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
        this.caType = this.domain.getCaType();
        this.updateRecordsToElementsRelation();
        let caType = this.caType.type;
        let typeRev = this.caType.typeRev;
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
            "businessUnit": this.caType.businessUnit,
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
        this.standardTextModalValue = '';
        this.standardTextAttachSettings.attachmentGrp = 0;

        this.standardTextGridData = [];
        let params1 = {
            "standardText": {
                "appliesToCaDiscrepancy": 'T',
                "businessUnit":           this.userData.businessUnit,
                "RStatus":                'A'
            },
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };
        if (this.domain.caData && this.domain.caData.caTypes && this.domain.caData.caTypes.useCaToStdText === 'T') {
            params1.module = 'CA';
            params1.type = this.domain.caData.caTypes.type;
        }
        this.caDiscrepancyService.getStandardTextList(params1).then(data1 => {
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
        angular.element( '#standardTextSelect' ).modal( 'show' );
    }

    geStandardTextGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caDiscrepancyService.getStandardTextGridColumns( this.vari[0] );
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
            "moduleType":   selectedRowData.moduleType || "CA",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standMessMtsn || selectedRowData.standardTextMtsn,
            "businessUnit": selectedRowData.businessUnit
        };
        let memoTextPromise = Promise.resolve();
        if ( standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0 ) {
            memoTextPromise = this.caDiscrepancyService.getMemoText( standardTextMemoReqDto )
                .then( data => {
                    this.standardTextModalValue = data.text;
                } );
        } else {
            this.standardTextModalValue = '';
        }
        this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardTextAttachSettings.moduleType = selectedRowData.moduleType || "CA";
        this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
        return memoTextPromise;
    }

    appendStandardText() {
        let currentText = angular.copy(this.caLineItem.descriptionText || "");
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
                    this.caLineItem.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp = result.data;
                    this.caLineItem.isAttachmentRevised = 'T';
                } );
        }

        switch (appendOrReplace) {
            case "A":
                this.caLineItem.descriptionText = ( this.caLineItem.descriptionText  || '' ) + '\n' + ( this.standardTextModalValue || '' );
                break;
            case "R":
                this.caLineItem.descriptionText =  ( this.standardTextModalValue || '' );
                break;
            default:
                break;
        }
        this.updateDiscrepancyText();
        return responsePromise;
    }

    getNextDateInRange () {
        if (this.caData.caTypes.containment === 'T') {
            if (this.caData.caTypes.defaultContainDays) {
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "indexDate":    this.caRecord.caExtension ? this.caRecord.caExtension : this.dateToFrmtDate(this.caRecord.caDateCreat),
                    "offset":       this.caData.caTypes.defaultContainDays
                };
                return  this.caDiscrepancyService.getNextDateInRange( params )
                    .then( data => {
                        this.caLineItem.dateContainmentDue = data.nextDateInRange;
                        this.formatDate();
                        return this.caLineItem.dateContainmentDue;
                    });
            } else {
                return  Promise.resolve(new Date());
            }
        } else {
            return  Promise.resolve(null);
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate () {
        this.caLineItem.dateContainmentDue = this.caLineItem.dateContainmentDue ? this.frmtDateToDate( this.caLineItem.dateContainmentDue ) : null;
    }

    getDefaultContacts () {
        if ( this.caRecord && this.caRecord.caSupplier ) {
            let params = {
                "supplier":     this.caRecord.caSupplier,
                "siteCode":     this.isNullOrEmpty( this.caRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.caRecord.siteCode,
                "businessUnit": this.caRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessCaDis' ).modal( 'show' );
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        this.domain.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            this.domain.defaultContacts[1] = data.data.contactList[1];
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
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.$state.go(this.goingToStateWithoutSaving, {});
                this.domain.setIsCaCreating( false );
                this.domain.setIsCaUpdating( false );
                if (this.caRecord) {
                    this.caLineItem = this.caDiscrepancyData.calineD[this.scope.currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig );
                }
            });
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a CA
                    if ((!this.isFromCaUIConfig && this.caRecord && this.caRecord.casn && this.domain.getIsCaUpdating() && !this.continueWithoutSaving) ||
                        (this.isFromCaUIConfig && this.caTypeDomain.recordEdited && !this.continueWithoutSaving)) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element('#warnOnUnSavedData').modal('show');
                        break;
                    } else if (this.isFromCaUIConfig && this.caTypeDomain.recordEdited && this.continueWithoutSaving) {
                        this.caTypeDomain.currentSelectedRecord = angular.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeDomain.currentSelectedRecordOriginalData);
                        this.caTypeDomain.clearFlags();
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.correctiveaction" ) || super.getGoingToState().includes( "app.correctiveaction.calist" ) ) && this.caRecord && this.caRecord.casn ) {
                    super.unlockCa( this.caRecord.casn );
                } else {
                    this.updateMemosTextForLetter();
                }
                if ( !super.getGoingToState().includes( "app.correctiveaction" ) ) {
                    this.domain.setCaReturnState(null);
                    this.domain.clearPreviousStateData();
                }
                this.domain.lockedByOther = false;
                if (this.caRecord) {
                    this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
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
                if ( this.caRecord && this.caRecord.casn > 0 ) {
                    this.saveData( true );
                    super.unlockCa( this.caRecord.casn );
                    if (this.caRecord) {
                        this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                    }
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openZoomMemoForm ( element ) {
        if (this.caRecord) {
            this.zoomElement = element;
            angular.element( "#zoomMemo" ).modal( "show" );
            openZoomMemoForm( this );
        }
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessCaDis' ).modal( 'show' );
    }

    openCaTypeChangeModal(confirm) {
        if ( confirm ) {
            this.caTypeListGridConfig = this.getCaTypeListGrid();
            this.caTypeListGridConfig.onRowClick = ( e ) => {
                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick( e )) {
                    this.changeDocumentType();
                }
            };

            this.caDiscrepancyService.getCaTypeCurrentList("T")
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.caTypeListGridData = data.caTypeList;
                        angular.element( '#CaChangeSelect' ).modal( 'show' );
                    }
                } );
        } else {
            let warningMessage = this.vari[0].CA_TYPE_CHANGE_WARNING;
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
        let dataGrid = getGridInstance( this.caTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        if ( selectedRows.length > 0 ) {
            let caType = selectedRows[0];
            this.domain.setCaType( caType );
            this.caRecord.canumber = this.caRecord.canumber.replace(this.caRecord.caType, caType.type);
            this.caRecord.caType = caType.type;
            this.caRecord.typeRev = caType.typeRev;
            this.caRecord.caRev = "B";
            this.caRecord.caWhoResp = this.userData.loginId;
            this.caType = this.domain.getCaType();
            super.setHeaderInfo(this.caRecord, this.parentScope);
            this.saveData(false, true);
        }
    }

    openClosureComments() {
        this.closureCommentsModel = "";
        this.closureAttachmentSettings.attachmentGrp = 0;
        angular.element('#closureCommentModel').modal('show');

        let params = {
            "businessUnit": this.caLineItem.businessUnit,
            "casn":         this.caLineItem.casn,
            "caLetter":     this.caLineItem.caLetter
        };
        this.caDiscrepancyService.getCaClsLetter( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    if (data && data.calineCls) {
                        this.closureAttachmentSettings.attachmentGrp = data.calineCls.attachmentGrp;
                        this.closureAttachmentSettings.businessUnit = data.calineCls.businessUnit;
                        let params1 = {
                            "moduleType":   "CA",
                            "rStatus":      "A",
                            "mtsn":         data.calineCls.closureMtsn,
                            "businessUnit": data.calineCls.businessUnit
                        };
                        if ( params1.mtsn != null && params1.mtsn != 0 ) {
                            this.caDiscrepancyService.getMemoText(params1).then(data1 => {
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
        this.caLineItem.closureComments = this.closureCommentsModel;
        this.caLineItem.closureCommentsEdited = true;
        this.caLineItem.clsAttachmentGrp = this.closureAttachmentSettings.attachmentGrp;
        this.saveData();
    }

    cancelClosureComments() {
        this.caLineItem.closureCommentsEdited = false;
    }

    saveClosureAttachment(attach) {
        this.closureAttachmentSettings.attachmentGrp = attach;
    }

    showDispPopUp() {
        if (this.caData.caTypes.typeDisPopup != null && this.caData.caTypes.typeDisPopup > 0) {
            if (this.caData.caTypes.typeDisPopup == 81) {
                this.ca6mPopUpLoaded = true;
                setTimeout(() => {
                    angular.element('#ca6mPopUpForm').modal('show');
                    openCa6mPopUp(this, false);
                }, 0);
            }
            if (this.caData.caTypes.typeDisPopup == 78) {
                let params = {
                    "casn":         this.caLineItem.casn,
                    "caLetter":     this.caLineItem.caLetter,
                    "businessUnit": this.caLineItem.businessUnit
                };
                this.dataService.getCaSupplierRecoveryDocumentTypes(params).then(data => {
                    if (data.data.message) {
                        this.showWarningMessage(data.data.message);
                    } else {
                        this.caSupplierRecoveryPopupCodes = data.data.documentTypeList;
                        this.caSupplierRecoveryPopUpLoaded = true;
                        setTimeout(() => {
                            angular.element('#caSupplierRecoveryPopUpForm').modal('show');
                            openCaSupplierRecoveryPopUp(this, false);
                        }, 0);
                    }
                });
            }
        }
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

    handleLookUpWarningMessages(message) {
        let errors = JSON.parse(message);
        let validWarningMessage = "";
        this.lookUpFieldsForWarning = [];
        for (const key in errors) {
            if (errors[key] == 'L') {
                this.lookUpFieldsForWarning.push(key);
            } else {
                let msg = this.getVariMessage("ENTER_VALID_VARIABLE");
                validWarningMessage += msg.replace("%1%", this.getVariMessage(this.lookUpUIElementById[key].displayLabelID)) + '\n';
            }
        }
        if (validWarningMessage.length > 0) {
            this.messageDialogBoxService.show(validWarningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.userAcceptedAllWarnings = true;
            this.showLookUpWarningMessage();
        }
    }

    showLookUpWarningMessage() {
        if (this.lookUpFieldsForWarning.length == 0) {
            this.saveData();
        } else {
            let key = this.lookUpFieldsForWarning[0];
            let warningMessage = this.vari[0].YES_NO_VARIABLE;
            warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.lookUpUIElementById[key].displayLabelID));
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.lookUpFieldsForWarning.splice(0, 1);
                    this.showLookUpWarningMessage();
                } else {
                    this.userAcceptedAllWarnings = false;
                }
            });
        }
    }

    updateDateContainmentDueInGridList(date) {
        let gridListData = this.domain.getGridResults();
        let index = gridListData.findIndex(caData => caData.casn == this.caRecord.casn);
        if (index != -1) {
            gridListData[index].dateContainmentDue =  this.dateToFrmtDate(date);
        }
        this.domain.setGridResults(gridListData);
        let currentGridList = this.domain.getCurrentGridResults();
        index = currentGridList.findIndex(caData => caData.casn == this.caRecord.casn);
        if (index != -1) {
            currentGridList[index].dateContainmentDue =  this.dateToFrmtDate(date);
        }
        this.domain.setCurrentGridResults(currentGridList);
    }
}

export default caDiscrepancyController;
