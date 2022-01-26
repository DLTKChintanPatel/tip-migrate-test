// LINT_TAG AEFD79D88A9280E66042B3EFC378CF711DA6EC7AC24CB9A3BB9044347E3BC8C6
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openSurveyApprovalFindForm } from '../../common/surveyApprovalFindForm/surveyApprovalFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class SmSurveyResultsController extends SupplierMasterController {
    constructor(smSurveyResultsService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, suppliercategorydomain) {
        super('smSurveyResults', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        this.messageDialogBoxService = messageDialogBoxService;
        this.stateParams = $stateParams;
        this.stateName = $state.current.name;
        this.location = $location;
        this.smSurveyResultsService = smSurveyResultsService;
        this.isFromSupplierCategoryUIConfig = false;
        if (this.stateName.includes('suppliercategoryuiconfig')) {
            this.isFromSupplierCategoryUIConfig = true;
            this.domain.clear();
            this.smRecord = null;
            this.supplierCategoryDomain = suppliercategorydomain;
            this.domain.setSupplierReadOnly(true);
            this.setScreenViewOnly();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.setLanguageFromUiConfiguration();
        } else {
            if (this.domain.isAuthorizedAccess) {
                this.validateUnAuthorizedAccess("SRtsSurveyResults7");
            }
        }
        this.initUISortingOptions();
        if (!this.domain.accessMap.tsSurveyResults7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsSurveyResults7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        if (this.userData.restrictSupplier == null) {
            this.internalUser = true;
        } else {
            this.internalUser = false;
        }
        this.isSmViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || this.isFromSupplierCategoryUIConfig);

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
            self.loadUILayout();
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            self.loadSurveyResults();
            self.loadUILayout();
        });

        $scope.$on('SR_CATEGORY_UI_CONFIG_LOADED', (event, categoryInfo) => {
            if (categoryInfo) {
                this.getSrSetupAndSaveConfiguration(categoryInfo);
            } else {
                this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
                this.loadUILayout();
            }
        });

        $scope.$on('CANCEL_SR_CATEGORY_UI_CONFIG_CHANGES', () => {
            this.domain.clear();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.loadUILayout();
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("SMSurveyResultsParentId", displayAdminPane);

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

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "supplierCategoryDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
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
        if (this.isFromSupplierCategoryUIConfig) {
            return;
        }
        var curSite = this.domain.getCurrentSiteCode();
        var curSup = this.domain.getCurrentSupplierNumber();
        var curBU = this.domain.getSupplierBusinessUnit();
        $log.info(curSup + ":" + curBU + ":" + curSite);
        let isCreating = false;
        if (this.domain.smRecords.smResults) {
            isCreating = true;
            $log.info("supplier:" + this.domain.smRecords.smResults.supplier);
        }
        if (isCreating) {
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
            this.emptySiteInfo();
        }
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
                    if (data.data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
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
                    this.commentsAttachSettings.businessUnit = this.smRecord.businessUnit;
                    if (!this.commentsAttachSettings.businessUnit) {
                        this.commentsAttachSettings.businessUnit = this.userData.businessUnit;
                    }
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
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsSMDrawer = {
            "connectWith": '#SMSurveyResultsParentId .tipitem',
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
                    self.updateSMSurveyResults(self);
                }
                this.updating = false;
            }
        };

        this.sortableOptionsCriticalView = {
            "connectWith": '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateSMSurveyResults(self);
                }
                this.updating = false;
            }
        };

        this.sortableAuditResultsView = {
            "connectWith": '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.auditResultsView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateSMSurveyResults(self);
                }
                this.updating = false;
            }
        };

        if (this.userData.isWebAdmin == false
            || this.isFromSupplierCategoryUIConfig == false
            || (this.supplierCategoryDomain && this.supplierCategoryDomain.isSrSetupReadOnly)) {
            this.sortableOptionsSMDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
            this.sortableAuditResultsView = {
                "disabled": true
            };
        }
    }

    updateSMSurveyResults(self) {
        console.log('updateSMSurveyResults');
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let auditResultsView = this.getViewWithoutDataSources(this.auditResultsView);

        let uiLayout = {
            "criticalView":     criticalView,
            "adminDrawerView":  adminDrawerView,
            "auditResultsView": auditResultsView
        };
        let uiLayoutString = angular.toJson(uiLayout);
        self.supplierCategoryDomain.generalUILayout = uiLayoutString;
        self.supplierCategoryDomain.generalUILayoutChanged = true;
        self.supplierCategoryDomain.dataModified();
        self.supplierCategoryDomain.setOriginalSrCategorySpecificData(self.supplierCategoryDomain.srCategorySpecificData);
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView, this.auditResultsView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView, this.auditResultsView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSrCategoryUiConfig);
    }

    updateSrCategoryUiConfig(scope) {
        let self = scope;
        self.supplierCategoryDomain.dataModified();
        self.supplierCategoryDomain.setOriginalSrCategorySpecificData(self.supplierCategoryDomain.srCategorySpecificData);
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
                "elementType":       "tipDate",
                "displayLabelID":    "DATE_LAST_SURVEYED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "surveyLast",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "DATE_LAST_SURVEYED"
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
                "helpdoc_key":             "SURVEY_BY"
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
                "ngClickEventName":  "openSurveyApprovalFind",
                "helpdoc_key":       "SURVEY_APPROVAL_CLASS"
            },
            {
                "id":                "surveyNext",
                "elementType":       "tipDate",
                "displayLabelID":    "DATE_SURVEY_DUE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "surveyNext",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "DATE_SURVEY_DUE"
            },
            {
                "id":                "sfollowDue",
                "elementType":       "tipDate",
                "displayLabelID":    "DATE_FOLLOW_UP_DUE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "sfollowDue",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "DATE_FOLLOW_UP_DUE"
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
                "helpdoc_key":       "SURVEY_TYPE"
            },
            {
                "id":                "sfollowDone",
                "elementType":       "tipDate",
                "displayLabelID":    "DATE_FOLLOW_UP_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "sfollowDone",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "DATE_FOLLOW_UP_COMPLETED"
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
                "helpdoc_key":       "SURVEY_REQUIRED"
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
                "helpdoc_key":       "CERTIFIED_SUPPLIER"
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
                "helpdoc_key":             "COMMENTS_GLOBAL"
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
                "helpdoc_key":       "SEQUENCE_NUMBER"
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
                "helpdoc_key":       "PERCENT_MAX_WEIGHTED_SCORE"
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
                "helpdoc_key":       "PERCENT_QUANTITY_PASSED"
            },
        ];
        if (this.isFromSupplierCategoryUIConfig && this.supplierCategoryDomain) {
            [ ...this.criticalView,
                ...this.auditResultsView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "supplierCategoryDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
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
        if (!this.validateRequiredField()) {
            this.drawRedBorders();
            return;
        }
        this.validateApprovalClass().then(isValid => {
            if (!isValid) {
                return;
            }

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
                        this.saveCustomElementsData(data.smRecord, false).then(() => {
                            this.eraseRedBorders();
                            this.domain.dataEdited = false;
                            this.loadSurveyResults();
                        });
                    }
                    this.smRecord.isCommentsRevised = "F";
                    this.smRecord.isAttachmentRevised = "F";
                });
        });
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
        let srCategory = this.isFromSupplierCategoryUIConfig ?
            lodash.get( this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory') : this.domain.srSetup.srCategory;
        let typeRev = this.isFromSupplierCategoryUIConfig ?
            lodash.get( this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev') : this.domain.srSetup.srCategoryRev;
        if (this.supplierCategoryDomain && this.supplierCategoryDomain.isCategoryCreating) {
            srCategory = "";
            typeRev = 0;
        }
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   'smSurveyResults',
                "typeCode":     srCategory,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result =>{
                $log.info("loadUILayout received: ", result);
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView, uiLayoutObj.auditResultsView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.adminDrawerView, this.auditResultsView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.auditResultsView) {
                            this.auditResultsView = this.mergeUiLayout(uiLayoutObj.auditResultsView, this.auditResultsView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    this.defaultUiFields();
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + srCategory);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }

                this.assingViewDataSources(this.criticalView, this.adminDrawerView, this.auditResultsView);
                let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView, this.auditResultsView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                if (this.isSmViewOnly) {
                    this.setScreenViewOnly();
                }
                this.applyMenuItemAccess();
                $('#comments').attr('contenteditable', !this.lookUpUIElementById["comments"].isReadOnly);
                if (this.isFromSupplierCategoryUIConfig) {
                    this.uiConfigSetup();
                }
                this.loadCustomElementsData(this.smRecord, false);
                this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.auditResultsView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    getSrSetupAndSaveConfiguration(categoryInfo) {
        this.getSrSetupRecord(categoryInfo).then(data => {
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory = data;
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.saveConfiguration();
        });
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let srCategory = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory');
        let typeRev = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev');

        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let auditResultsView = this.getViewWithoutDataSources(this.auditResultsView);

        let uiLayout = { "criticalView": criticalView, "adminDrawerView": adminDrawerView, "auditResultsView": auditResultsView };
        let uiLayoutString = angular.toJson(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     srCategory,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result =>{
            if (result.message) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element('#warningMess').modal('show');
            }
        });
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
        let memoRequestDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         this.smRecord.surveyMtsn,
            "businessUnit": this.smRecord.businessUnit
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
        let accessType = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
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

    validateApprovalClass() {
        let params = {
            "appClass":     this.smRecord.appClass,
            "businessUnit": this.userData.businessUnit
        };

        return this.smSurveyResultsService.findSurveyApprovalList(params).then(data =>{
            let warningMessage = null;
            if (data.message) {
                warningMessage = data.message;
            } else if (!data.surveyApprovalList || data.surveyApprovalList.length == 0) {
                warningMessage = "PLEASE_ENTER_VALID_SURVEY_APPROVAL_CLASS";
            }

            if (!this.isNullOrEmptyString(warningMessage)) {
                this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                    this.doFocus("appClass");
                });
                return false;
            }
            return true;
        });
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
                                        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                                            this.domain.dataEdited = false;
                                            this.domain.isCreating = false;
                                            // this.cancelClick();
                                            this.$state.go(this.goingToStateWithoutSaving, {});
                                        });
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
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
export default SmSurveyResultsController;
