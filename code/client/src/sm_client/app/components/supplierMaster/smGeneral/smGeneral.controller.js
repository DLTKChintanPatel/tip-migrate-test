// LINT_TAG E546C0C1441DAC3DFDE191379D6009993B042242B990DA5C96C8539FD6727179
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';

class SmGeneralController extends SupplierMasterController {
    constructor(smGeneralService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, messageDialogBoxService, suppliercategorydomain) {
        super('smGeneral', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);

        //
        //this.vari = this.dataService.returnLanguage();

        this.stateParams = $stateParams;
        this.location =  $location;
        this.smGeneralService = smGeneralService;

        this.messageDialogBoxService = messageDialogBoxService;
        this.smFilterOperationsLineItem = {};
        this.stateName = $state.current.name;
        this.name = 'smGeneral';
        this.isFromSupplierCategoryUIConfig = false;
        if (this.stateName.includes('suppliercategoryuiconfig')) {
            this.isFromSupplierCategoryUIConfig = true;
            this.domain.clear();
            this.smRecord = null;
            this.supplierCategoryDomain = suppliercategorydomain;
            this.domain.setSupplierReadOnly(true);
            this.setScreenViewOnly();
            this.initAttachmentBars();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.setLanguageFromUiConfiguration();
        }
        $log.info("tsGeneralInfo7: " + this.domain.accessMap.tsGeneralInfo7);
        if (!this.domain.accessMap.tsGeneralInfo7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsGeneralInfo7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }

        if (this.domain.supplierSelected && !this.domain.isCreating) {
            this.isSmGeneralViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || this.isFromSupplierCategoryUIConfig);
            this.loadGVendor();
        }
        this.smLineItem = {};
        this.activate();
        this.populateCodes();
        this.initUISortingOptions();
        if (this.domain.isCreating) {
            this.clickAdd();
        } else {
            this.loadSMGeneralData();
            this.subtierTypeTransform();
        }

        this.previewQicIndex = 0;
        this.previewQicData = {};
        this.previewQicList = [];

        //this.onSupplierTypeChange(null,null);
        //this.onSrCategoryChange(null,null);
        //this.initAttachmentBars();

        //this.smRecord.isSmUpdating = "T";
        //this.smRecord.isSmCreating = "F";

        let self = this;
        $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            self.loadGVendor();
            self.loadSMGeneralData();
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmGeneralViewOnly = !self.userCanEdit;
                if ( self.isSmGeneralViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
        });

        $scope.$on('SITE_CODE_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            self.loadGVendor();
            self.loadSMGeneralData();
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmGeneralViewOnly = !self.userCanEdit;
                if ( self.isSmGeneralViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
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

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveDataForGeneral();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            self.cancelClick();
        });

        $scope.$on('SR_RECORD_CREATE', function () {
            self.clickAdd();
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("SMGeneralParentId", displayAdminPane);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "supplierCategoryDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    populateCodes() {
        this.smLineItem.abc = [];
        this.smLineItem.abc.push("Primary");
        this.smLineItem.abc.push("Sub-tier");
        this.smLineItem.abc.push("Both");

        this.idMaker = 4;
        this.smLineItem.srList = []; //TODO:
        this.getSRCategoryList().then(data => {
            this.smLineItem.srList = data.srCategoryList;
            this.smLineItem.src = [];
            for (var i = 0; i < this.smLineItem.srList.length; i++) {
                this.smLineItem.src.push(this.smLineItem.srList[i].srCategory);
            }
            this.smLineItem.src.sort();
        });

        this.smLineItem.stList = [];
        this.getSupplierTypeList().then(data => {
            this.smLineItem.stList = data.srVendorTypeList;
            this.smLineItem.smSupplierType = [];
            for (var j = 0; j < this.smLineItem.stList.length; j++) {
                this.smLineItem.smSupplierType.push(this.smLineItem.stList[j].vendorType);
            }
            this.smLineItem.smSupplierType.sort();
        });
    }

    activate() {
        super.activate();
        this.lookUp = {};
        this.smRecord = {};
        this.smGeneralData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getSmPwadmin();
    }

    updateSMGeneral(self) {
        console.log('updateSMGeneral');
        this.removeSrCategoryFromAdminDrawerView();
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {
            "criticalView":    criticalView,
            "quantityView":    quantityView,
            "standardView":    standardView,
            "adminDrawerView": adminDrawerView
        };
        let uiLayoutString = angular.toJson(uiLayout);
        self.supplierCategoryDomain.generalUILayout = uiLayoutString;
        self.supplierCategoryDomain.generalUILayoutChanged = true;
        self.supplierCategoryDomain.dataModified();
        self.supplierCategoryDomain.setOriginalSrCategorySpecificData(self.supplierCategoryDomain.srCategorySpecificData);
    }

    removeSrCategoryFromAdminDrawerView() {
        let srCategoryElement = this.adminDrawerView.find(item => item.id === 'srCategory');
        let index = this.adminDrawerView.indexOf(srCategoryElement);
        if (!this.isNullOrEmpty(srCategoryElement) && index > -1) {
            this.adminDrawerView.splice(index, 1);
            this.criticalView.push(srCategoryElement);
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsSMDrawer = {
            "connectWith": '#SMGeneralParentId .tipitem',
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
                    self.updateSMGeneral(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#SMGeneralParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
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
                    self.updateSMGeneral(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsQuantityView = {
            "connectWith": '#SMGeneralParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.quantityView.map(function (i) {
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
                    self.updateSMGeneral(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#SMGeneralParentId .tipitem',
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
                    self.updateSMGeneral(self);
                }
                this.updating = false;
            }
        };

        if (this.userData.isWebAdmin == false
            || this.isFromSupplierCategoryUIConfig == false
            || (this.supplierCategoryDomain && this.supplierCategoryDomain.isSrSetupReadOnly)) {
            this.sortableOptionsSMDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsQuantityView = {
                "disabled": true,
            };
            this.sortableOptionsStandardView = {
                "disabled": true,
            };
        }
    }

    initAttachmentBars() {
        $log.info("initAttachmentBars");
        this.commentsAttachSettings = {
            "isViewOnly":          this.isFromSupplierCategoryUIConfig,
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.standardTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SR",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.standardTextAttachSettings);
    }

    assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView);
        this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    defaultUiFields() {
        this.standardView = [

        ];
        this.adminDrawerView = [

        ];
        this.criticalView = [
            {
                "id":                "supplier",
                "elementType":       "input",
                "displayLabelID":    "SM_SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        this.domain.isCreating ? false : true,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "supplier",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "SUPPLIER"
            },
            {
                "id":                      "parentSupplierID",
                "elementType":             "searchableinput",
                "displayLabelID":          "SM_PARENT_SUPPLIER_ID",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "smRecord",
                "bindValue":               "parentSupplierID",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openSupplierFindFormForParentSupplier",
                "isLockIconVisible":       this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin,
                "isLookupIconVisible":     this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin,
                "isNullIconVisible":       this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin,
                "isDrilldown":             true,
                "drilldownClickEventName": "supplierDrillDownOpen",
                "helpdoc_key":             "PARENT_SUPPLIER_ID"
            },
            {
                "id":                "poYearToDate",
                "elementType":       "number",
                "displayLabelID":    "SM_PO_YEAR_TO_DATE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "poYearToDate",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PO_YEAR_TO_DATE",
                "integerLen":        11,
                "floatLen":          4
            },
            {
                "id":                "supplierName",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "SM_SUPPLIER_NAME",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "supplierName",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "SUPPLIER_NAME"
            },
            {
                "id":                "subtierType",
                "elementType":       "dropdown",
                "displayLabelID":    "SM_SUBTIER_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "smLineItem",
                "bindValue":         "subtierType",
                "dropdownselection": "abc",
                "ngChangeEventName": "onSubtierTypeChange",
                "helpdoc_key":       "SUB_TIER_TYPE"
            },
            {
                "id":                "paymentYearToDate",
                "elementType":       "number",
                "displayLabelID":    "SM_PAYMENT_YEAR_TO_DATE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "paymentYearToDate",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PAYMENT_YEAR_TO_DATE",
                "integerLen":        11,
                "floatLen":          4
            },
            {
                "id":                "srCategory",
                "elementType":       "dropdown",
                "displayLabelID":    "SM_SR_CATEGORY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "smLineItem",
                "bindValue":         "srCategory",
                "dropdownselection": "src",
                "ngChangeEventName": "onSrCategoryChange",
                "helpdoc_key":       "SR_CATEGORY"
            },
            {
                "id":                "appliesToFracas",
                "elementType":       "checkbox",
                "displayLabelID":    "SM_APPLIES_TO_FRACAS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "appliesToFracas",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "APPLIES_TO_FRACAS"
            },
            {
                "id":                "previousYearPOTotal",
                "elementType":       "number",
                "displayLabelID":    "SM_PREVIOUS_YEAR_PO_TOTAL",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "previousYearPOTotal",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PREVIOUS_YEAR_PO_TOTAL"
            },
            {
                "id":                      "supplierType",
                "elementType":             "dropdown",
                "displayLabelID":          "SM_SUPPLIER_TYPE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "smLineItem",
                "bindValue":               "vtype",
                "dropdownselection":       "smSupplierType",
                "ngChangeEventName":       "onSupplierTypeChange",
                "isLookupIconVisible":     (this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin),
                "isNullIconVisible":       (this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin),
                "isValidationIconVisible": (this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin),
                "helpdoc_key":             "SUPPLIER_TYPE"
            },
            {
                "id":                "supplierLimitedToToolManufacturing",
                "elementType":       "checkbox",
                "displayLabelID":    "SM_SUPPLIER_LIMITED_TO_TOOL_MFG_ONLY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "supplierLimitedToToolManufacturing",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "SUPPLIER_LIMITED_TO_TOOL"
            },
            {
                "id":             "mrp_Status",
                "elementType":    "input",
                "displayLabelID": "SM_MRP_STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smRecord",
                "bindValue":      "mrp_Status",
                "helpdoc_key":    "MRP_STATUS"
            },
            {
                "id":             "supplierStatus",
                "elementType":    "input",
                "displayLabelID": "SM_SUPPLIER_STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smRecord",
                "bindValue":      "supplierStatus",
            }
        ];
        this.quantityView = [
            /* {
                id: "mrp_Status",
                elementType: "input",
                displayLabelID: "SM_MRP_STATUS",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "mrp_Status",
            },
            {
                id: "supplierStatus",
                elementType: "input",
                displayLabelID: "SM_SUPPLIER_STATUS",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "supplierStatus",
                "helpdoc_key": "SUPPLIER_STATUS"
            },*/
            {
                "id":             "lastReceipt",
                "elementType":    "date",
                "displayLabelID": "SM_LAST_RECEIPT",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smRecord",
                "bindValue":      "lastReceipt",
                //"ngChangeEventName": "dataModified",
                "helpdoc_key":    "LAST_RECEIPT"
            },
            {
                "id":             "dateLastLogin",
                "elementType":    "date",
                "displayLabelID": "SM_DATE_SUPPLIER_LAST_LOGGED_IN",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smRecord",
                "bindValue":      "dateLastLogin",
                //"ngChangeEventName": "dataModified",
                "helpdoc_key":    "DATE_LAST_LOGGED_IN "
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
                "width":                   "col-xs-12 col-sm-12 col-md-12",
                "attachmentSettingsName":  "commentsAttachSettings",
                "attachmentSaveEventName": "saveCommentsAttachments",
                "ngChangeEventName":       "updateCommentsText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ];
        if (this.isFromSupplierCategoryUIConfig && this.supplierCategoryDomain) {
            [ ...this.criticalView,
                ...this.standardView,
                ...this.quantityView,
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

    loadSMGeneralData() {
        $log.info("loadSMGeneralData");
        this.bindDataToScreen();
    }

    processGeneral( path ) {
        this.location.path( path );
    }

    /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        this.smRecord = this.smGeneralData.smResults ? this.smGeneralData.smResults : this.smRecord;
        if ( this.smGeneralData.smResults) {
            this.smRecord.isSmUpdating = "T";
            this.smRecord.isSmCreating = "F";
        } else {
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
        }
        this.smRecord.isCommentsRevised = "F";
        this.smRecord.siteCode = this.domain.getCurrentSiteCode();
        this.tempCurrSiteCode = this.smRecord.siteCode;
        //this.loadMemoText();
        this.smLineItem.smResults = this.smRecord;
        this.formatDate();
        this.loadUILayout();
    }

    navigateToGeneral(params) {
        this.$state.go('app.suppliermaster.smgeneral', params);
    }

    fieldsToBeWipedOut(currentView, newUiLayoutObj) {
        currentView.forEach(item => {
            let inCritView = newUiLayoutObj.criticalView.find(ele => ele.id == item.id);
            let inStadView = newUiLayoutObj.standardView.find(ele => ele.id == item.id);
            let inQtyView = newUiLayoutObj.quantityView.find(ele => ele.id == item.id);
            if (this.isNullOrEmpty(inCritView) && this.isNullOrEmpty(inStadView) && this.isNullOrEmpty(inQtyView)) {
                if (this.lookUpUIElementById[item.id].isCustomElement === true) {
                    this.customElementData[item.id] = null;
                } else {
                    this.smRecord[item.bindValue] = null;
                }
            }
        });
    }

    getNewUILayout(params) {
        return super.loadUILayout(params).then(result => {
            if (result && angular.isString(result.layoutObject)) {
                let newUiLayoutObj = angular.fromJson(result.layoutObject);
                this.fieldsToBeWipedOut(this.criticalView, newUiLayoutObj);
                this.fieldsToBeWipedOut(this.standardView, newUiLayoutObj);
                this.fieldsToBeWipedOut(this.quantityView, newUiLayoutObj);
            }
        });
    }

    wipeOutDataOfHiddenFields(data) {
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   'smGeneral',
            "typeCode":     data.srCategory,
            "typeRev":      data.srCategoryRev,
            "businessUnit": this.userData.businessUnit
        };
        return this.getNewUILayout(params);
    }

    saveDataForGeneral() {
        if (this.domain.isCreating || (this.domain.srSetup.srCategory == this.smLineItem.srCategory)) {
            this.saveData();
            return;
        }

        let message = this.getVariMessage("DO_YOU_WISH_TO_WIPE_OUT_THE_DATA_OR_KEEP_THE_DATA_STORED_FOR_SUPPLIER_CATEGORY");
        this.messageDialogBoxService
            .show(message, this.enums.MESSAGE_DIALOG_BOX.WIPEKEEPCANCEL)
            .then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.CANCEL) {
                    this.cancelClick();
                    this.domain.dataEdited = false;
                    this.domain.isCreating = false;
                } else if (res == this.enums.MESSAGE_DIALOG_BOX.WIPE) {
                    let params = {
                        "srCategory":   this.smLineItem.srCategory,
                        "businessUnit": this.smRecord.businessUnit
                    };
                    this.getSrSetupRecord(params).then(data => {
                        this.wipeOutDataOfHiddenFields(data).then(() => {
                            this.saveData();
                        });
                    });
                } else {
                    this.saveData();
                }
            });
    }

    saveData(acceptWarning) {
        if (this.validateRequiredField()) {
            if (this.validateSubtierType()) {
                this.smRecord.supplierType = this.smLineItem.supplierType;
                this.smRecord.srCategory = this.smLineItem.srCategory ;
                this.formatDate();
                //   let smRecordParams = angular.copy(this.smRecord);

                //    if ( this.smRecord.isCommentsRevised == 'T')
                //        this.smRecord.comments = this.smLineItem.comments;

                this.generalTransform();
                let smRecordParms = {
                    "supplierType":             this.smRecord.supplierType,
                    "srCategory":               this.smRecord.srCategory,
                    "vnumber":                  this.smRecord.vnumber,
                    "vname":                    this.smRecord.vname,
                    "vstatus":                  this.smRecord.vstatus,
                    "mrp_Status":               this.smRecord.mrp_Status,
                    "parentVNumber":            this.smRecord.parentVNumber,
                    "poYrToDateAmt":            this.smRecord.poYrToDateAmt,
                    "prevsYrPoTotalAmt":        this.smRecord.prevsYrPoTotalAmt,
                    "subtierType":              this.smRecord.subtierType,
                    "appliesToFracas":          this.smRecord.appliesToFracas,
                    "toolMfgOnly":              this.smRecord.toolMfgOnly,
                    "isSmUpdating":             this.domain.isCreating ? "F" : "T",
                    "isSmCreating":             this.domain.isCreating ? "T" : "F",
                    "isCommentsRevised":        this.smRecord.isCommentsRevised,
                    "supplierMtsn":             this.smRecord.supplierMtsn ? this.smRecord.supplierMtsn : 0,
                    "attachmentGrp":            this.smRecord.attachmentGrp ? this.smRecord.attachmentGrp : 0,
                    "vtype":                    this.smRecord.vtype,
                    "pymntYrToDateAmt":         this.smRecord.paymentYearToDate,
                    "businessUnit":             this.smRecord.businessUnit,
                    "fromHost":                 this.smRecord.fromHost,
                    "rstatus":                  this.smRecord.rstatus,
                    "supplierStatus":           this.smRecord.supplierStatus,
                    "comments":                 this.smRecord.comments,
                    "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false,
                    "defaultSiteCode":          this.userData.businessUnitObj.defaultSiteCode,
                    "acceptWarning":            acceptWarning
                };

                if (this.orignalSmRecord && this.orignalSmRecord.data) {
                    smRecordParms.vpercentGoal = this.orignalSmRecord.data.vpercentGoal;
                    smRecordParms.vnumberGoal = this.orignalSmRecord.data.vnumberGoal;
                }

                if (this.domain.isCreating) {
                    smRecordParms.vstatus = 'U';
                    smRecordParms.rstatus = 'A';
                    smRecordParms.businessUnit = this.userData.businessUnit;
                    smRecordParms.attachmentGrp = this.smRecord.attachmentGrp;
                    smRecordParms.supplierStatus = this.smRecord.supplierStatus;
                    smRecordParms.fromHost = this.smRecord.fromHost;
                    this.domain.setCurrentSiteCode('');
                }
                this.smGeneralService.saveSmGeneral(smRecordParms)
                    .then(data => {
                        $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            if (data.validationFailed) {
                                this.handleValidationErrors(message);
                            } else {
                                this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        } else {
                            if (data.defualtSiteCreated) {
                                this.domain.setCurrentSiteCode(this.userData.businessUnitObj.defaultSiteCode);
                                this.smRecord.siteCode = this.userData.businessUnitObj.defaultSiteCode;
                            }
                            if (this.domain.isCreating) {
                                this.domain.supplierList.push(this.smRecord);
                                this.domain.currentGridResults.push(this.smRecord);
                                this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                            }
                            this.domain.setCurrentSupplier(this.smRecord);
                            this.loadGVendor();
                            this.formatDate();
                            this.eraseRedBorders();
                            this.setHeaderInfo(this.smRecord);
                            this.domain.dataEdited = false;
                            this.domain.isCreating = false;
                            this.domain.setSupplierSelected(true);
                            this.domain.setSupplierReadOnly(false);
                            let dataSegmentsToSave = this.createCustomElemenetDataDto();
                            if (dataSegmentsToSave && dataSegmentsToSave.length > 0) {
                                this.saveCustomElementsData(this.smRecord, true).then(() => {
                                    this.stepsToPerformAfterCustomDataHandled();
                                });
                            } else {
                                this.stepsToPerformAfterCustomDataHandled();
                            }
                        }
                    });
            } else {
                this.warningMessage = this.vari[0].SUPPLIER_NUMBER + " " + this.smRecord.supplier + " " + this.vari[0].SUPPLIER_SUBTIER_TYPE_WARNING;
                angular.element("#warningMess").modal("show");
            }
        } else {
            this.drawRedBorders();
        }
    }

    stepsToPerformAfterCustomDataHandled() {
        this.tempCurrSiteCode = this.domain.getCurrentSiteCode();
        this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
        this.getSrSetupRecord(this.smRecord).then(data => {
            this.domain.setSrSetup(data);
            this.loadUILayout();
        });
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        } else {
            angular.element("#warningMess").modal('hide');
        }
    }

    // handleValidationErrors(message) {
    //     if (message == "DO_YOU_WISH_TO_CONTINUE_WITH_INVALID_SUPPLIER_TYPE") {
    //         this.messageDialogBoxService
    //             .show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.YESNO)
    //             .then(res => {
    //                 if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
    //                     this.saveData(true);
    //                 }
    //             });
    //     } else {
    //         this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    //     }
    // }

    handleValidationErrors(message) {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
    }

    validateSubtierType() {
        let response = true;
        if (this.smRecord.isSupplierSubtier && (this.orignalSmRecord.data.subtierType == "B" || this.orignalSmRecord.data.subtierType == "S")) {
            if ((this.orignalSmRecord.data.subtierType != this.smRecord.subtierType) && this.smRecord.subtierType == "P") {
                response = false;
            }
        }
        return response;
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isSmGeneralViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    /**Validate required fields */
    validateRequiredField() {
        let isValid = true;
        if (this.lookUpUIElementById["supplier"].isRequired && !this.smRecord.supplier) {
            isValid = isValid ? false : isValid;
        }

        if (this.lookUpUIElementById["supplierName"].isRequired && !this.smRecord.supplierName) {
            isValid = isValid ? false : isValid;
        }

        if (this.lookUpUIElementById["subtierType"].isRequired && !this.smRecord.subtierType) {
            isValid = false;
        }

        if (this.lookUpUIElementById["srCategory"].isRequired && !this.smRecord.srCategory) {
            isValid = false;
        }

        if (!isValid) {
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS'];
            angular.element('#warningMess').modal('show');
        }

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders() {
        if (this.lookUpUIElementById["supplier"].isRequired && !this.smRecord.smSupplier) {
            this.lookUpUIElementById["supplier"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["supplier"].drawRedBorder = false;
        }
        if (this.lookUpUIElementById["subtierType"].isRequired && !this.smRecord.subtierType) {
            this.lookUpUIElementById["subtierType"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["subtierType"].drawRedBorder = false;
        }
        if (this.lookUpUIElementById["srCategory"].isRequired && !this.smRecord.srCategory) {
            this.lookUpUIElementById["srCategory"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["srCategory"].drawRedBorder = false;
        }
    }

    /**Draw red borders around required fields. */
    eraseRedBorders() {
        this.lookUpUIElementById["supplier"].drawRedBorder = false;
    }

    /**Draw red asterisk after field label */
    drawAsterisks() {
        this.lookUpUIElementById["supplier"].isRequired = true;
        this.lookUpUIElementById["subtierType"].isRequired = true;
        this.lookUpUIElementById["srCategory"].isRequired = true;
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.smLineItem.supplierType = this.smRecord.supplierType;
        this.smLineItem.srCategory = this.smRecord.srCategory;
        if ( this.smLineItem.subtierType == 'Primary') {
            this.smRecord.subtierType = 'P';
        } else if ( this.smLineItem.subtierType == 'Both') {
            this.smRecord.subtierType = 'B';
        } else if ( this.smLineItem.subtierType == 'Sub-tier') {
            this.smRecord.subtierType = 'S';
        } else {
            this.smRecord.subtierType = '';
        }
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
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
                "screenName":   'smGeneral',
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
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.quantityView) {
                            this.quantityView = this.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView = this.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    this.defaultUiFields();
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + srCategory);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
                let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.enableDisableField();
                if (this.smRecord) {
                    if ((this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW')) {
                        this.setScreenViewOnly();
                    }
                }
                this.drawAsterisks();
                this.applyMenuItemAccess();
                if ( this.isSmGeneralViewOnly ) {
                    this.setScreenViewOnly();
                }
                $('#comments').attr('contenteditable', !this.lookUpUIElementById["comments"].isReadOnly);
                if (this.isFromSupplierCategoryUIConfig) {
                    this.uiConfigSetup();
                }
                this.loadCustomElementsData(this.smRecord, true);
                this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.quantityView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    /** Disable and enable field based on SM type */
    enableDisableField() {
        let smType = this.domain.srSetup;
        if (smType) {
            // Couldn't find any usage of this fields.
            // this.lookUpUIElementById["smLotQty"].isReadOnly = smType.lockCaLotQty === 'T' ? true : false;
            // this.lookUpUIElementById["smQtyInsp"].isReadOnly = smType.lockCaQtyInsp === 'T' ? true : false;
            // this.lookUpUIElementById["smQtyNc"].isReadOnly = smType.lockCaQtyNc === 'T' ? true : false;
            // this.lookUpUIElementById["smPo"].isReadOnly = smType.lockPoFld === 'T' ? true : false;
            // this.lookUpUIElementById["smLn"].isReadOnly = smType.lockPoLineFld === 'T' ? true : false;
            // this.lookUpUIElementById["smSupPn"].isVisible = smType.supplierPartValidate === 'D' ? false : true;
            this.lookUpUIElementById["parentSupplierID"].isReadOnly = smType.lockParentVNumberFld === 'T';
        }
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
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = { "criticalView": criticalView, "quantityView": quantityView, "standardView": standardView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties.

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

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSrCategoryUiConfig);
    }

    setTypeCodes() {
        let self = this;
        if (self.lookUpUIElementById) {
            self.lookUpUIElementById.supplierType.validationType = self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.vendorTypeValidate;
            self.lookUpUIElementById.parentSupplierID.validationType = self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.parentVNumberValidate;

            self.lookUpUIElementById.parentSupplierID.isLocked = self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.lockParentVNumberFld == 'T' ? true : false;
        }
    }

    updateSrCategoryUiConfig(scope) {
        let self = scope;
        self.supplierCategoryDomain.dataModified();
        self.supplierCategoryDomain.setOriginalSrCategorySpecificData(self.supplierCategoryDomain.srCategorySpecificData);
        self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.vendorTypeValidate = self.lookUpUIElementById.supplierType.validationType;
        self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.parentVNumberValidate = self.lookUpUIElementById.parentSupplierID.validationType;

        self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.lockParentVNumberFld = self.lookUpUIElementById.parentSupplierID.isLocked ? 'T' : 'F';
    }

    getSRCategory(id) {
        var i;
        for (i in this.smLineItem.src) {
            if (this.smLineItem.src[i].id == id) {
                return this.smLineItem.src[i].name;
            }
        }
    }

    getSRCategoryList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        return this.dataService.getSupplierList(request).then(result => result.data);
    }

    getSupplierTypeList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        let res =  this.dataService.getSupplierType(request).then(result => result.data);
        return res;
        //return this.dataService.getSupplierType(request).then(result => result.data);
    }

    getSupplierSubtiers() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "siteCode":       this.smRecord.siteCode,
            "supplierNumber": this.smRecord.supplier,
            "businessUnit":   this.userData.businessUnit
        };
        let res =  this.dataService.getSupplierSubtiers(request).then(result => result.data);
        return res;
        //return this.dataService.getSupplierType(request).then(result => result.data);
    }

    onSupplierTypeChange(bindValue, id) {
        this.smRecord.vtype = this.smLineItem.vtype;
        this.dataModified();
    }

    onSrCategoryChange(bindValue, id) {
        if (!this.domain.isCreating) {
            this.loadCategoryPreview(this.smLineItem.srCategory);
        } else {
            this.smRecord.srCategory = this.smLineItem.srCategory;
            this.dataModified();
        }
    }

    loadCategoryPreview(category) {
        let request = {
            "supplierNumber": this.domain.currentSupplierNumber,
            "srCategory":     category,
            "businessUnit":   this.domain.supplierBusinessUnit
        };
        this.dataService.previewSrQICRanks(request)
            .then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.previewQicIndex = 0;
                    this.previewQicData = {};
                    this.previewQicList = [];
                    if (data.data.newPreview) {
                        this.previewQicList = data.data.srQICRanksList;
                    }
                    if (this.previewQicList.length > 0) {
                        this.previewQicData = this.previewQicList[0];
                        this.smQAContainer = 'smQAContainer';
                        this.smQAGenericName = this.enums.SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME;
                        this.smQAGridConfig = this.getPreviewListGridConfig(this.vari);
                        this.calculateTotalScore();
                        angular.element('#srCategoryPreview').modal('show');
                    } else {
                        this.updateSrCategory();
                    }
                }
            });
    }

    getPreviewListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smGeneralService.getListGridColumns(this.vari[0]);
        // gridConfig['editing'] =  {
        //     "mode": 'cell'
        // };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig['onCellClick'] = (e) =>{
            $log.info('onCellClick ', e);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        // gridConfig['bindingOptions'] =  {
        //     "dataSource":            'vm.previewQicData.srQicRanks',
        //     'editing.allowUpdating': false,
        //     'editing.allowAdding':   false,
        // };
        gridConfig['onRowUpdated'] = (e) =>{
            $log.info('onRowUpdated', e);
        };
        // gridConfig['stateStoring'] = initGridStateStoring(this, this.smQAContainer, this.smQAGenericName);
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smQAContainer, this.smQAGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    canQicSitePrev() {
        return !(this.previewQicIndex > 0);
    }

    canQicSiteNext() {
        return !(this.previewQicIndex < this.previewQicList.length - 1);
    }

    firstQicSite() {
        this.previewQicIndex = 0;
        this.previewQicData = this.previewQicList[0];
        this.calculateTotalScore();
    }

    prevQicSite() {
        this.previewQicIndex--;
        this.previewQicData = this.previewQicList[this.previewQicIndex];
        this.calculateTotalScore();
    }

    nextQicSite() {
        this.previewQicIndex++;
        this.previewQicData = this.previewQicList[this.previewQicIndex];
        this.calculateTotalScore();
    }

    lastQicSite() {
        this.previewQicIndex = this.previewQicList.length - 1;
        this.previewQicData = this.previewQicList[this.previewQicIndex];
        this.calculateTotalScore();
    }

    calculateTotalScore() {
        let totalScore = 0;
        if (this.previewQicData.srQicRanks) {
            for (let i = 0;i < this.previewQicData.srQicRanks.length;i++) {
                totalScore = totalScore + this.previewQicData.srQicRanks[i].score;
            }
        }
        this.previewTotalScore = totalScore;

        let totalWeight = 0;
        if (this.previewQicData.srQicRanks) {
            for (let i = 0;i < this.previewQicData.srQicRanks.length;i++) {
                // this.smQAGridData[i].score = (this.smQAGridData[i].qicWeight/100)*this.smQAGridData[i].rank
                totalWeight = totalWeight + this.previewQicData.srQicRanks[i].qicWeight;
            }
        }
        this.previewTotalWeight = totalWeight;
    }

    updateSrCategory() {
        this.smRecord.srCategory = this.smLineItem.srCategory;
        this.dataModified();
    }

    updateSrCategoryCancel() {
        this.smLineItem.srCategory = this.smRecord.srCategory;
    }

    onSubtierTypeChange(bindValue, id) {
        if (this.smLineItem.subtierType == 'Primary') {
            this.smRecord.subtierType = 'P';
        } else if (this.smLineItem.subtierType  == 'Sub-tier') {
            this.smRecord.subtierType = 'S';
        } else if (this.smLineItem.subtierType == 'Both') {
            this.smRecord.subtierType = 'B';
        } else {
            this.smRecord.subtierType = '';
        }

        this.dataModified();
    }

    updateViews() {
        $log.info('updateViews');
        this.formatDate();
        this.populateCodes();
        this.loadMemoText();
        this.assingViewDataSources(this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView);
    }

    loadMemoText() {
        $log.info("loadMemoText: ", this.smRecord.supplierMtsn);
        let memoRequestDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         this.smRecord.supplierMtsn,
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

    appendStandardText() {
        this.smLineItem.descriptionText = (this.smLineItem.descriptionText || '') + '\n' + (this.standardTextModalValue || '');
        this.updateCommentsText();

        if (this.standardTextAttachSettings.attachmentGrp != 0) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.commentsAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.commentsAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.commentsAttachSettings.attachmentGrp;

            this.dataService.copyAttachments(copyAttachmentsDTO)
                .then(result => {
                    this.smRecord.attachmentGrp = this.commentsAttachSettings.attachmentGrp = result.data;
                    this.smRecord.isAttachmentRevised = 'T';
                });
        }
    }

    subtierTypeTransform(subtierType) {
        if (subtierType == 'P') {
            this.smLineItem.subtierType = 'Primary';
            this.smRecord.subtierType = 'P';
        } else if (subtierType == 'S') {
            this.smLineItem.subtierType = 'Sub-tier';
            this.smRecord.subtierType = 'S';
        } else if (subtierType == 'B') {
            this.smLineItem.subtierType = 'Both';
            this.smRecord.subtierType = 'B';
        } else {
            this.smLineItem.subtierType = '';
            this.smRecord.subtierType = '';
        }
    }

    generalTransform() {
        this.smRecord.vnumber = this.smRecord.supplier;
        this.smRecord.vname = this.smRecord.supplierName;
        this.smRecord.vstatus = this.smRecord.vstatus;
        this.smRecord.mrp_Status = this.smRecord.mrp_Status;
        this.smRecord.parentVNumber = this.smRecord.parentSupplierID;
        //this.smRecord.vlastRec = this.smLineItem.lastReceipt;
        this.smRecord.poYrToDateAmt = this.smRecord.poYearToDate;
        this.smRecord.prevsYrPoTotalAmt = this.smRecord.previousYearPOTotal;
        this.smRecord.pymntYrToDateAmt = this.smRecord.paymentYearToDate;
        //this.smrecord.SrCategory = ;
        //this.smrecord.subtierType = ;
        //this.smrecord.appliesToFracas = ;
        this.smRecord.toolMfgOnly = this.smRecord.supplierLimitedToToolManufacturing;
        this.smRecord.vtype = this.smLineItem.vtype;
        //this.smrecord.businessUnit = ;
        //this.smRecord.dateLastLogin = this.smLineItem.dateLastLogin;
        //this.smrecord.pymntYrToDateAmt = ;
    }

    loadGVendor() {
        if (this.isFromSupplierCategoryUIConfig) {
            return;
        }
        let gVendorRequestDto = {
            "vnumber":      this.domain.currentSupplierNumber,
            "businessUnit": this.domain.supplierBusinessUnit
        };
        this.initAttachmentBars();
        this.dataService.getGVendor(gVendorRequestDto)
            .then(data => {
                //this.smRecord = {};
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.orignalSmRecord = angular.copy(data);
                    this.assignDataTosmRecord(data);
                }
            });
    }

    assignDataTosmRecord(data) {
        $log.info("assignDataTosmRecord");
        this.smRecord.supplier = data.data.vnumber;
        this.smRecord.supplierName = data.data.vname;

        if (this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' && this.domain.currentSupplier) {
            this.smRecord.mrp_Status = this.domain.currentSupplier.mrp_Status;
            this.smRecord.supplierStatus = this.domain.currentSupplier.supplierStatus || "U";
        } else {
            this.smRecord.mrp_Status = data.data.vstatus;
            this.smRecord.supplierStatus = data.data.supplierStatus;
        }

        this.smRecord.parentSupplierID = data.data.parentVNumber;
        this.smRecord.poYearToDate = data.data.poYrToDateAmt;
        this.smRecord.previousYearPOTotal = data.data.prevsYrPoTotalAmt;
        this.smRecord.paymentYearToDate = data.data.pymntYrToDateAmt;
        this.smRecord.supplierLimitedToToolManufacturing = data.data.toolMfgOnly;
        this.smRecord.attachmentGrp = data.data.attachmentGrp;
        this.smLineItem.vtype = data.data.vtype;
        this.smRecord.supplierMtsn = data.data.supplierMtsn;
        this.smRecord.appliesToFracas = data.data.appliesToFracas;
        this.smRecord.fromHost = data.data.fromHost;
        this.smRecord.vstatus = data.data.vstatus;
        this.smRecord.rstatus = data.data.rstatus;
        this.smRecord.businessUnit = data.data.businessUnit;
        this.smRecord.isSupplierSubtier = data.data.isVendorSubtier;

        this.smRecord.isSmUpdating = "T";
        this.smRecord.isSmCreating = "F";
        this.smRecord.isCommentsRevised = "F";
        this.smRecord.srCategory = data.data.srCategory;
        this.smLineItem.srCategory = data.data.srCategory;

        this.subtierTypeTransform(data.data.subtierType);
        this.smRecord.dateLastLogin = data.data.dateLastLogin ? this.frmtDateToDate(data.data.dateLastLogin) : null;
        this.smRecord.lastReceipt = data.data.vlastRec ? this.frmtDateToDate(data.data.vlastRec) : null;

        this.commentsAttachSettings.attachmentGrp = this.smRecord.attachmentGrp;
        this.commentsAttachSettings.businessUnit = this.smRecord.businessUnit;
        this.loadMemoText();
    }

    clickAdd() {
        $log.info('clickAdd');
        this.domain.dataEdited = true;
        this.clearFields();
        this.loadUILayout();
        this.smRecord.isSmUpdating = "F";
        this.smRecord.isSmCreating = "T";
        $log.info('clickAdd: ', this.commentsAttachSettings);
        $('#comments').attr('contenteditable', true);
    }

    emptySiteInfo() {
        this.smRecord.supplier = '';
        this.smRecord.srCategory = this.smLineItem.src ? this.smLineItem.src[0] : null;
        this.smRecord.supplierName = '';
        this.smRecord.vstatus = 'U';
        this.smRecord.mrp_Status = '';
        this.smRecord.parentSupplierID = '';
        this.smRecord.poYearToDate = 0;
        this.smRecord.paymentYearToDate = 0;
        this.smRecord.previousYearPOTotal = 0;
        this.smRecord.subtierType = 'P';
        this.smRecord.appliesToFracas = 'F';
        this.smRecord.supplierLimitedToToolManufacturing = 'F';
        this.smRecord.isSmUpdating = 'F';
        this.smRecord.isSmCreating = 'T';
        this.smRecord.isCommentsRevised = 'F';
        this.smRecord.supplierMtsn = 0;
        this.smRecord.attachmentGrp = 0;
        this.smRecord.vtype = this.smLineItem.smSupplierType ? this.smLineItem.smSupplierType[0] : null;
        this.smRecord.pymntYrToDateAmt = 0;
        this.smRecord.comments = '';
        this.smRecord.lastReceipt = null;
        this.smRecord.dateLastLogin = null;
        this.smRecord.supplierStatus = '';
        this.smRecord.siteCode = '';
    }

    setDefaultValues() {
        this.smRecord.vstatus = 'U';
        this.smRecord.rstatus = 'A';
        this.smRecord.businessUnit = this.userData.businessUnit;
        this.smRecord.attachmentGrp = 0;
        this.smRecord.appliesToFracas = 'F';
        this.smRecord.fromHost = 'F';
        this.smRecord.toolMfgOnly = 'F';
        this.smRecord.supplierStatus = 'U';
        this.tempCurrSiteCode = this.domain.getCurrentSiteCode();

        this.subtierTypeTransform(this.smRecord.subtierType);
        this.initAttachmentBars();
        this.setHeaderInfo(this.smRecord);
    }

    clearFields() {
        this.emptySiteInfo();
        this.setDefaultValues();
        this.smRecord.isSmUpdating = "F";
        this.smRecord.isSmCreating = "T";
        this.smRecord.isCommentsRevised = "F";
    }

    cancelClick() {
        this.loadUILayout();
        if (this.orignalSmRecord) {
            this.assignDataTosmRecord(this.orignalSmRecord);
        } else if (this.domain.currentSupplierNumber) {
            this.loadGVendor();
        } else {
            this.$state.go('app.suppliermaster.supplierquery');
        }
        this.smRecord.isCommentsRevised = "F";
        this.domain.setCurrentSiteCode(this.tempCurrSiteCode);
    }

    onNotificationRatingChange(bindValue, id) {

    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    openSupplierFindFormForParentSupplier() {
        this.findFormLoaded.supplier = true;
        let params = {
            "useReqBuOnly": true
        };
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this, params);
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (supplierRowData) {
            this.smRecord.parentSupplierID = supplierRowData.supplierNumber;
            this.dataModified();
        }
    }

    supplierDrillDownOpen() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.smRecord.parentSupplierID, this.vari[0].SM_PARENT_SUPPLIER_ID, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER);
        }, 0);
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
                                            this.cancelClick();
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

export default SmGeneralController;
