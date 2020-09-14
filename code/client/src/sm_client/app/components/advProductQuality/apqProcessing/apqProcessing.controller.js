// LINT_TAG 21DAC92B0248075D44419A8AA0769288EA70C7B41805AB82FDEDD7D9F50FC52A
'use strict';
import $log from 'hlog';
import GridController, { getGridInstance, gridDeleteRow, gridGetRowIndexByKey, gridGetSelectedRowsData,
    gridSaveEditData, gridSelectRows, gridSelectRowsByIndexes } from '../../grid/grid.controller';
import AdvProductQualityController from '../advProductQuality.controller';

class ApqProcessingController extends AdvProductQualityController {
    constructor(apqProcessingService, dataService, $state, advProductQualityDomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super('apqProcessing', dataService, advProductQualityDomain, apqProcessingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent.vm;
        this.compile = $compile;
        this.location = $location;
        this.apqProcessingService = apqProcessingService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.isFromUIConfig = false;
        this.findFormLoaded = {};
        this.apqRecord = {};
        this.initializeUILayout();
    }

    initializeUILayout() {
        this.loadUILayout().then(()=> {
            this.initAttachmentBars();
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.adminDrawerView);
            this.assignUILayoutDataSources(this.riskAssessmentView);
            this.assignUILayoutDataSources(this.standardView);
            let combinedArrayOfAllSection = [ this.adminDrawerView, this.riskAssessmentView, this.standardView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            // this.loadCustomElementsData();
            if (this.isFromRiUIConfig) {
                this.uiConfigSetup();
            }
        });
    }

    initAttachmentBars () {
        // let isViewOnly = this.isViewOnlyUIConfig();
        let isViewOnly = false;
        this.processingAttachSettings = {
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

        this.setupAttachBars( this.processingAttachSettings );
        this.setupAttachBars( this.riskAssessmentAttachSettings );
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.adminDrawerView, this.riskAssessmentView, this.standardView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.adminDrawerView, this.riskAssessmentView, this.standardView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateRiSetup);
    }

    loadUILayout() {
        let self = this;
        this.defaultUiFields();
        return new Promise((resolve, reject) => {
            resolve();
            // this.loadCustomElements().then(() => {
            //     let params = {
            //         "loginId":      this.userData.loginId,
            //         "screenName":   this.name,
            //         "typeCode":     'RI',
            //         "typeRev":      this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
            //         "businessUnit": this.userData.businessUnit
            //     };
            //     super.loadUILayout(params).then(result => {
            //         if (result && angular.isString(result.layoutObject)) {
            //             let uiLayoutObj = angular.fromJson(result.layoutObject);
            //             this.domain.uiLayout = result;
            //             if (uiLayoutObj) {
            //                 $log.info("Loading custom layout from server");
            //                 this.processUILayoutString(uiLayoutObj);
            //             }
            //         } else {
            //             if (result && result.message) {
            //                 $log.warn("Error from server on uiLoad: ", result.message);
            //             }
            //         }
            //         resolve([]);
            //     });
            // });
        });
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.standardView, uiLayoutObj.riskAssessmentView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.adminDrawerView, this.standardView, this.riskAssessmentView ]);
        if (uiLayoutObj.adminDrawerView) {
            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
        }
        if (uiLayoutObj.standardView) {
            this.standardView = this.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
        }
        if (uiLayoutObj.riskAssessmentView) {
            this.riskAssessmentView = this.mergeUiLayout(uiLayoutObj.riskAssessmentView, this.riskAssessmentView, allSavedElements, allDefaultElements);
        }
    }

    // saveConfiguration() {
    //     // this.riParametersDomain.stateController.saveChanges(true).then(success => {
    //     //     if (success) {
    //     // this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);

    //     this.updateRecordsToElementsRelation();

    //     let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
    //     let standardView = this.getViewWithoutDataSources(this.standardView);
    //     let riskAssessmentView = this.getViewWithoutDataSources(this.riskAssessmentView);

    //     let uiLayout = { "adminDrawerView": adminDrawerView, "standardView": standardView, "riskAssessmentView": riskAssessmentView };
    //     let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

    //     let params = {
    //         "loginId":      this.userData.loginId,
    //         "screenName":   this.name,
    //         "typeCode":     'RI',
    //         "typeRev":      this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
    //         "businessUnit": this.userData.businessUnit,
    //         "layoutObject": uiLayoutString
    //     };
    //     $log.info("UI Layout save obj:", params);
    //     super.saveUILayout(params).then(result => {
    //         if (result.message) {
    //             this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
    //             angular.element('#warningMessRiIdent').modal('show');
    //         }
    //         this.initializeUILayout();
    //     });
    //     //     }
    //     // });
    // }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#APQProcessingParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.adminDrawerView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateApqProcessing(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#APQProcessingParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.standardView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateApqProcessing(self);
                }
                this.updating = false;
            }
        };

        this.sortableOptionsRiskAssessmentView = {
            "connectWith": '#APQProcessingParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.riskAssessmentView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateApqProcessing(self);
                }
                this.updating = false;
            }
        };
        if (this.userData.isWebAdmin == false || !this.isFromRiUIConfig || this.riParametersDomain.recordIsEdited) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
            this.sortableOptionsRiskAssessmentView = {
                "disabled": true
            };
        }
    }

    updateApqProcessing(self) {
        console.log('updateRiIdentifciation');
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let riskAssessmentView = this.getViewWithoutDataSources(this.riskAssessmentView);

        let uiLayout = {
            "adminDrawerView":    adminDrawerView,
            "standardView":       standardView,
            "riskAssessmentView": riskAssessmentView,
        };
        let uiLayoutString = angular.toJson(uiLayout);
        self.riParametersDomain.identificationUILayout = uiLayoutString;
        self.riParametersDomain.identificationUILayoutChanged = true;
        self.riParametersDomain.recordIsEdited = true;
    }

    defaultUiFields() {
        this.adminDrawerView = [];
        this.standardView = [
            {
                "id":                      "dueDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_DUE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "dueDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqExtension",
                "elementType":             "date",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqExtension",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "scheduleStatus",
                "elementType":             "dropdown",
                "displayLabelID":          "SCHEDULE_STATUS",
                "isVisible":               true,
                "isRequired":              false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "scheduleStatus",
                "dropdownselection":       "scheduleStatusList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "category",
                "elementType":             "dropdown",
                "displayLabelID":          "CATEGORY_CODE",
                "isVisible":               true,
                "isRequired":              false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "category",
                "dropdownselection":       "categoryList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWhoModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "dateModified",
                "elementType":             "date",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "owner",
                "elementType":             "input",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "owner",
                "ngChangeEventName":       "dataModified",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "processingComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                // "isReadOnly":              this.isViewOnlyUIConfig(),
                "isReadOnly":              false,
                "attachmentSettingsName":  "processingAttachSettings",
                "attachmentSaveEventName": "dataModified",
                "dataSourceName":          "caLineItem",
                "bindValue":               "processingComment",
                "width":                   "col-md-12",
                "ngChangeEventName":       "dataModified",
                "zoomMemoEventName":       "openZoomMemoForm",
                // "disableResize":           this.isViewOnlyUIConfig(),
                "disableResize":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ];
        this.riskAssessmentView = [
            {
                "id":                      "riskAssessmentComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "RISK_ASSESSMENT_COMMENTS",
                "isVisible":               true,
                // "isReadOnly":              this.isViewOnlyUIConfig(),
                "isReadOnly":              false,
                "attachmentSettingsName":  "riskAssessmentAttachSettings",
                "attachmentSaveEventName": "dataModified",
                "dataSourceName":          "caLineItem",
                "bindValue":               "riskAssessmentComment",
                "width":                   "col-md-12",
                "ngChangeEventName":       "dataModified",
                "zoomMemoEventName":       "openZoomMemoForm",
                // "disableResize":           this.isViewOnlyUIConfig(),
                "disableResize":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "riskCompletedBy",
                "elementType":             "input",
                "displayLabelID":          "RISK_ASSESSMENT_COMPLETED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "riskCompletedBy",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "riskAssessmentLevel",
                "elementType":             "dropdown",
                "displayLabelID":          "RISK_ASSESSMENT_LEVEL",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "riskAssessmentLevel",
                "dropdownselection":       "riskAssessmentLevelList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "dateRiskCompleted",
                "elementType":             "date",
                "displayLabelID":          "DATE_RISK_ASSESSMENT_COMPLETED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "dateRiskCompleted",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "riskCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "RISK_ASSESSMENT_COMPLETED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "riskCompleted",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },

        ];
        // if (this.isViewOnlyUIConfig()) {
        //     this.disableValidationIcons(this.adminDrawerView);
        //     this.disableValidationIcons(this.riskAssessmentView);
        //     this.disableValidationIcons(this.standardView);
        // }
    }

    dataModified() {

    }
}

export default ApqProcessingController;
