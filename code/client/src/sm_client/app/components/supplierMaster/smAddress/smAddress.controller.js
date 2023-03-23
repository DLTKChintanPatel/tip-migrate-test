// LINT_TAG 27D1D4039127B8910C61E1BC1ABD788BEF7BBC492CB1B58610A8067D249A252A
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import SupplierMasterController from '../supplierMaster.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class SmAddressController extends SupplierMasterController {
    constructor(smAddressService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, suppliercategorydomain) {
        super('smAddress', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.stateParams = $stateParams;
        this.stateName = $state.current.name;
        this.location =  $location;
        this.smAddressService = smAddressService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.isFromSupplierCategoryUIConfig = false;
        this.disableDelete = false;
        if (this.stateName.includes('suppliercategoryuiconfig')) {
            this.isFromSupplierCategoryUIConfig = true;
            this.domain.clear();
            this.smRecord = {};
            this.supplierCategoryDomain = suppliercategorydomain;
            this.domain.setSupplierReadOnly(true);
            this.setScreenViewOnly();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.setLanguageFromUiConfiguration();
        }
        if (!this.domain.accessMap.tsAddress7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsAddress7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmAddressViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || this.isFromSupplierCategoryUIConfig );  //(this.domain.getSupplierReadOnly() || !this.userCanEdit)
        this.activate();
        this.loadUILayout();
        this.addressList = [];
        this.initUISortingOptions();
        this.uilayoutPromise.then( () => {
            if (!this.isFromSupplierCategoryUIConfig) {
                this.loadSMAddressData();
                if (this.activateBySiteCode) {
                    this.getSiteDetails();
                } else {
                    this.getSiteDetailsList();
                }
            }
        });

        this.updateReports = false;

        let self = this;
        $scope.$on('SITE_CODE_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            if (self.domain.currentSupplierNumber && self.domain.currentSiteCode && self.domain.currentSiteCode != self.userData.businessUnitObj.defaultSiteCode) {
                self.getSiteDetails();
            } else if (self.userData.businessUnitObj.activateSupplierBySiteCode != 'T') {
                self.getSiteDetailsList();
            }
            //self.getSiteDetailsList();

            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmAddressViewOnly = !self.userCanEdit;
                if ( self.isSmAddressViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            self.gotoAddress();
        });

        $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            if (self.domain.currentSupplierNumber && self.domain.currentSiteCode && self.domain.currentSiteCode != self.userData.businessUnitObj.defaultSiteCode) {
                self.getSiteDetails();
            } else if (self.userData.businessUnitObj.activateSupplierBySiteCode != 'T') {
                self.getSiteDetailsList();
            }
            //self.getSiteDetailsList();
            if (self.domain.currentSiteCode == null || self.domain.currentSiteCode == "" || self.domain.currentSiteCode == self.userData.businessUnitObj.defaultSiteCode) {
                self.addressList = [];
                self.smRecord = {};
                let s = angular.copy(self.smRecord);
                self.addressList.push(s);
                self.addressIdx = 0;
                self.smRecord.isSmUpdating = "T";
                self.smRecord.isSmCreating = "F";
                self.assignViewDataSources(self.criticalView, self.adminDrawerView);
            }
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmAddressViewOnly = !self.userCanEdit;
                if ( self.isSmAddressViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            self.gotoAddress();
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            if (self.addressList && self.addressList.length && self.addressIdx > -1) {
                self.gotoAddress();
            } else {
                // self.createAddress();
                self.cancelAddress();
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

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.loginIdFindFromData = '';
        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("SMAddressParentId", displayAdminPane);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "supplierCategoryDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.lookUp = {};
        this.smRecord = {};
        this.smAddressData = this.domain.getDomainData();
        this.addressData = {};
        this.addressData.smRecord = {};
        this.smPwadmin = this.domain.getSmPwadmin();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsSMDrawer = {
            "connectWith": '#SMAddressParentId .tipitem',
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
                    self.updateSMAddress(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#SMAddressParentId .tipitem',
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
                    self.updateSMAddress(self);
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
        }
    }

    updateSMAddress(self) {
        console.log('updateSMAddress');
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {
            "criticalView":    criticalView,
            "adminDrawerView": adminDrawerView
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
        this.setTypeCodes();
    }

    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSrCategoryUiConfig);
    }

    setTypeCodes() {
        let self = this;
    }

    updateSrCategoryUiConfig(scope) {
        let self = scope;
        self.supplierCategoryDomain.dataModified();
        self.supplierCategoryDomain.setOriginalSrCategorySpecificData(self.supplierCategoryDomain.srCategorySpecificData);
    }

    assignViewDataSources(criticalView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    defaultUiFields() {
        this.adminDrawerView = [

        ];
        this.criticalView = [
            {
                "id":                "siteCode",
                "elementType":       "input",
                "displayLabelID":    "SITE_CODE",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "siteCode",
                "maxlength":         "15",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "SITE_CODE"
            },
            {
                "id":                      "internalContact",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "INTERNAL_CONTACT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "smRecord",
                "bindValue":               "defaultInternalContact1",
                "ngClickEventName":        "openLoginIdFindFormForPrimaryInternalContact",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownInternalContact1",
                "ngBlurEventName":         "validateInternalContact1",
                "maxlength":               "8",
                "ngChangeEventName":       "dataModified",
                "cssStyle":                ".lowercase",
                "helpdoc_key":             "INTERNAL_CONTACT"
            },
            {
                "id":                      "internalContact2",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "INTERNAL_CONTACT2",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "smRecord",
                "bindValue":               "defaultInternalContact2",
                "ngClickEventName":        "openLoginIdFindFormForSecondaryInternalContact",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownInternalContact2",
                "ngBlurEventName":         "validateInternalContact2",
                "maxlength":               "8",
                "ngChangeEventName":       "dataModified",
                "cssStyle":                ".lowercase",
                "helpdoc_key":             "INTERNAL_CONTACT_2"
            },
            {
                "id":                "hostSiteId",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "HOST_SITE_ID",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "hostSiteId",
                "maxlength":         "40",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "HOST_SITE_ID"
            },
            {
                "id":                "phone",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "PHONE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "phone",
                "maxlength":         "32",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PHONE"
            },
            {
                "id":                "entidLdDoDaac",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "IAC_LD_DO_DAAC",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "entidLdDoDaac",
                "maxlength":         "10",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "LD_DO_DAAC"
            },
            {
                "id":                "add1",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ADDRESS_LINE_1",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "add1",
                // ngBlurEventName: "toggleReport",
                "maxlength":         "80",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "ADDRESS"
            },
            {
                "id":                "fax",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "FAX",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "fax",
                "maxlength":         "32",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "FAX"
            },
            {
                "id":                "entidUnDuns",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "IAC_UN_DUNS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "entidUnDuns",
                "maxlength":         "10",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "UN_DUNS"
            },
            {
                "id":                "add2",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ADDRESS_LINE_2",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "add2",
                // ngBlurEventName: "toggleReport",
                "maxlength":         "80",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "ADDRESS"
            },
            {
                "id":                "contact1",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT1",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "contact1",
                "maxlength":         "80",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PURCHASING_CONTACT"
            },
            {
                "id":                "entidDCageCode",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "IAC_D_CAGE_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "entidDCageCode",
                "maxlength":         "10",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "D_CAGE_CODE"
            },
            {
                "id":                "add3",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ADDRESS_LINE_3",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "add3",
                // ngBlurEventName: "toggleReport",
                "maxlength":         "80",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "ADDRESS"
            },
            {
                "id":                "contact1Phone",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT1_PHONE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "contact1Phone",
                "maxlength":         "32",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PURCHASING_CONTACT_PHONE"
            },
            {
                "id":                "city",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "city",
                "maxlength":         "30",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "CITY"
            },
            {
                "id":                "add4",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ADDRESS_LINE_4",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "add4",
                // ngBlurEventName: "toggleReport",
                "maxlength":         "35",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "ADDRESS"
            },
            {
                "id":                "contact1Email",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT1_EMAIL",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "contact1Email",
                "maxlength":         "100",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PURCHASING_CONTACT_EMAIL"
            },
            {
                "id":                "state",
                "elementType":       "input",
                "displayLabelID":    "STATE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "state",
                "maxlength":         "2",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "STATE"
            },
            {
                "id":                "add5",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ADDRESS_LINE_5",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "add5",
                // ngBlurEventName: "toggleReport",
                "maxlength":         "35",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "ADDRESS"
            },
            {
                "id":                "qualityContact",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT2",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "contact2",
                "maxlength":         "80",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "QUALITY_CONTACT"
            },
            {
                "id":                "county",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "COUNTY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "county",
                "maxlength":         "25",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "COUNTY"
            },
            {
                "id":                "add6",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ADDRESS_LINE_6",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "add6",
                // ngBlurEventName: "toggleReport",
                "maxlength":         "35",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "ADDRESS"
            },
            {
                "id":                "contact2Phone",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT2_PHONE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "contact2Phone",
                "maxlength":         "32",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "QUALITY_CONTACT_PHONE"
            },
            {
                "id":                "zip",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ZIP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "zip",
                "maxlength":         "20",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "ZIP"
            },
            {
                "id":                "contact2Email",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT2_EMAIL",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "contact2Email",
                "maxlength":         "100",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "QUALITY_CONTACT_EMAIL"
            },
            {
                "id":                "province",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "PROVINCE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "province",
                "maxlength":         "25",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PROVINCE"
            },
            {
                "id":                "country",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "COUNTRY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "country",
                "maxlength":         "25",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "COUNTRY"
            },
            {
                "id":                "www",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "WWW",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "www",
                "maxlength":         "80",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "WEB_SITE_ADDRESS"
            },
            {
                "id":                "useForReports",
                "elementType":       "checkbox",
                "displayLabelID":    "USE_FOR_REPORTS",
                "isVisible":         true,
                "isReadOnly":        (this.smRecord.useForReports == "T" || this.smRecord.isOnlySiteCode),
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "useForReports",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "USE_FOR_REPORTS"
            },

        ];
        if (this.isFromSupplierCategoryUIConfig && this.supplierCategoryDomain) {
            [ ...this.criticalView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "supplierCategoryDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
        this.viewlooker = this.criticalView;
    }

    dataModified() {
        this.domain.dataEdited = true;
        this.addressEdited = true;
    }

    loadSMAddressData() {
        this.bindDataToScreen();
    }

    processAddress( path ) {
        this.location.path( path );
    }

    /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        this.smRecord = this.smAddressData.smResults ? this.smAddressData.smResults : this.smRecord;
        this.formatDate();
        this.loadUILayout();
    }

    navigateToAddress(params) {
        this.$state.go('app.suppliermaster.smaddress', params);
    }

    clickDeleteAddressActivateBySiteCode() {
        if (this.smRecord.useForReports == 'T') {
            //shouldn't ever get here.
            this.messageDialogBoxService.show("CANNOT_DELETE_USE_FOR_REPORTS", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.messageDialogBoxService.show("DELETE_RECORD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteAddress();
                }
            });
        }
    }

    clickDeleteAddress() {
        if (this.addressList && this.addressList.length > 1 && this.smRecord.useForReports == 'T') {
            this.messageDialogBoxService.show("CANNOT_DELETE_USE_FOR_REPORTS", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.messageDialogBoxService.show("DELETE_RECORD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteAddress();
                }
            });
        }
    }

    deleteAddress() {
        $log.info("deleteAddress");
        if (this.smRecord && this.smRecord.gvendorSitesPk) {
            var self = this;
            //
            let params = angular.copy(this.smRecord);
            params.rstatus = 'I'; // We don't actually delete, just mark inactive
            params.srCategory = this.domain.currentSupplier.srCategory;
            params.isReportsUpdating = "F";
            params.isSmUpdating = "T";
            params.vnumber = this.domain.currentSupplier.supplier;
            params.useForReports = "F";
            this.smAddressService.saveSmAddress(params).then(data => {
                $log.info('deleteAddress received: ', data);
                if (data.message) {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newrec = data.smRecord;
                    if (data.isSuccess) {
                        self.addressList.splice(self.addressIdx, 1);
                        if (self.addressList.length <= self.addressIdx) {
                            self.addressIdx--;
                        }
                        if (self.addressList.length == 0) {
                            self.smRecord = {};
                            self.setScreenViewOnly();
                            self.addressEdited = false;
                            self.isSmAddressViewOnly = false;
                            self.disableDelete = true;
                        } else {
                            self.gotoAddress();
                        }
                    } else {
                        self.messageDialogBoxService.show("DELETE_FAILED", self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }
    }

    saveData() {
        $log.info("saveData");
        if (this.validateSiteCode() && this.validateRequiredField() && this.validateContactsOnSave()) {
            this.smRecord.businessUnit = this.smRecord.businessUnit ? this.smRecord.businessUnit : this.userData.businessUnit;
            let smRecordParams = angular.copy(this.smRecord);
            smRecordParams.srCategory = this.domain.currentSupplier.srCategory;
            smRecordParams.vnumber = this.domain.currentSupplier.supplier;

            // TWJ-9570 : need to set this flag "isReportsUpdating" true if there is a site code exist. 
            // In case of supplier in BU not managed by site code will have default site code 'N/A' exists in database.
            if ((this.addressList.length && (this.addressIdx > -1)) || !this.activateBySiteCode) {
                smRecordParams.isReportsUpdating = "T";
            } else {
                smRecordParams.isReportsUpdating = "F";
            }
            var self = this;
            this.smAddressService.saveSmAddress(smRecordParams).then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message == 'REACTIVATE_SITE_CODE') {
                        this.askReactivate();
                    } else {
                        self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    let newrec = data.smRecord;
                    let customDataParam = angular.copy(newrec);
                    customDataParam.supplier = customDataParam.vnumber;
                    self.saveCustomElementsData(customDataParam, false).then(() => {
                        if (self.smRecord.isSmCreating === "T") {
                            if (self.activateBySiteCode) {
                                self.domain.currentSupplier.siteCode = newrec.siteCode;
                                self.domain.setCurrentSiteCode(newrec.siteCode);
                                self.addressList[0] = newrec;
                            } else {
                                self.addressList.push(newrec);
                                self.addressIdx = self.addressList.length - 1;
                            }
                        } else {
                            self.addressList[self.addressIdx] = newrec;
                        }
                        self.setValuesAfterSavingData(newrec);
                    });
                }
                //this.domain.siteCodes = null;
                //super.getSupplierSites();
            });
        } else {
            this.drawRedBorders();
        }
    }

    askReactivate () {
        this.messageDialogBoxService.show("REACTIVATE_SITE_CODE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "siteCode":     this.smRecord.siteCode,
                    "vnumber":      this.smRecord.vnumber,
                    "businessUnit": this.userData.businessUnit
                };
                this.dataService.reactivateSmAddress(params).then(result => result.data).then(data => {
                    let newrec = data.smRecord;
                    let customDataParam = angular.copy(newrec);
                    customDataParam.supplier = customDataParam.vnumber;
                    this.saveCustomElementsData(customDataParam, false).then(() => {
                        if (this.activateBySiteCode) {
                            this.domain.currentSupplier.siteCode = newrec.siteCode;
                            this.domain.setCurrentSiteCode(newrec.siteCode);
                            this.addressList[0] = newrec;
                        } else {
                            this.addressList.push(newrec);
                            this.addressIdx = this.addressList.length - 1;
                        }
                        this.setValuesAfterSavingData(newrec);
                    });
                });
            }
        });
    }

    setValuesAfterSavingData(newrec) {
        this.gotoAddress();
        this.formatDate();
        this.eraseRedBorders();
        if (this.activateBySiteCode) {
            this.lookUpUIElementById["siteCode"].isReadOnly = true;
        }
        if (newrec.useForReports == "T") {
            this.addressList.forEach((site) => {
                site.useForReports = ((site.gvendorSitesPk == newrec.gvendorSitesPk) ? 'T' : 'F');
            });
            this.loadUILayout();
        }
        this.domain.dataEdited = false;
        this.addressEdited = false;
    }

    validateSiteCode() {
        $log.info("validateSiteCode");
        let site = this.addressList.find( (item) => {
            return item.siteCode == this.smRecord.siteCode;
        });

        if (!site || (site && site.gvendorSitesPk == this.smRecord.gvendorSitesPk)) {
            return true;
        } else {
            this.messageDialogBoxService.show('SITE_CODE_ALREADY_EXISTS', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
    }

    /**Validate required fields */
    validateRequiredField() {
        let isValid = true;
        if ( !this.smRecord.siteCode) {
            isValid = false;
        }
        if (this.lookUpUIElementById["entidLdDoDaac"].isRequired && !this.smRecord.entidLdDoDaac) {
            isValid = isValid ? false : isValid;
        }
        if (this.lookUpUIElementById["entidDCageCode"].isRequired && !this.smRecord.entidDCageCode) {
            isValid = isValid ? false : isValid;
        }
        if (this.lookUpUIElementById["entidUnDuns"].isRequired && !this.smRecord.entidUnDuns) {
            isValid = isValid ? false : isValid;
        }
        $log.info("isValid: ", isValid);
        if (!isValid) {
            this.messageDialogBoxService.show('ENTER_REQUIRED_FIELDS', this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders() {
        $log.info("drawRedBorders");
        if ( !this.smRecord.siteCode ) {
            this.lookUpUIElementById["siteCode"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["siteCode"].drawRedBorder = false;
        }
        if (this.lookUpUIElementById["entidLdDoDaac"].isRequired && !this.smRecord.iacLdDoDaac) {
            this.lookUpUIElementById["entidLdDoDaac"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["entidLdDoDaac"].drawRedBorder = false;
        }
        if (this.lookUpUIElementById["entidDCageCode"].isRequired && !this.smRecord.iacDCageCode) {
            this.lookUpUIElementById["entidDCageCode"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["entidDCageCode"].drawRedBorder = false;
        }
        if (this.lookUpUIElementById["entidUnDuns"].isRequired && !this.smRecord.iacUnDuns) {
            this.lookUpUIElementById["entidUnDuns"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["entidUnDuns"].drawRedBorder = false;
        }
    }

    /**Draw red borders around required fields. */
    eraseRedBorders() {
        this.lookUpUIElementById["siteCode"].drawRedBorder = false;
        this.lookUpUIElementById["entidLdDoDaac"].drawRedBorder = false;
        this.lookUpUIElementById["entidDCageCode"].drawRedBorder = false;
        this.lookUpUIElementById["entidUnDuns"].drawRedBorder = false;
    }
    /**Draw red asterisk after field label */
    drawAsterisks() {

    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        /*         this.smRecord.dateIdentified = this.smRecord.dateIdentified? this.frmtDateToDate(this.smRecord.dateIdentified) : null;
        this.smRecord.smDateReq = this.smRecord.smDateReq ? this.frmtDateToDate(this.smRecord.smDateReq) : null;
        this.smRecord.dateResponseReceived = this.smRecord.dateResponseReceived ? this.frmtDateToDate(this.smRecord.dateResponseReceived) : null;
        this.smRecord.smExtension = this.smRecord.smExtension ? this.frmtDateToDate(this.smRecord.smExtension) : null;
 */    }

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
        this.uilayoutPromise = Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   'smAddress',
                "typeCode":     srCategory,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result =>{
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.adminDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.adminDrawerView);
                let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.enableDisableField();
                /*if(this.smRecord){
                    if(this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW'){
                        this.setScreenViewOnly();
                    }
                } */
                this.drawAsterisks();
                this.applyMenuItemAccess();
                if ( this.isSmAddressViewOnly ) {
                    this.setScreenViewOnly();
                }
                if (this.isFromSupplierCategoryUIConfig) {
                    this.uiConfigSetup();
                }
                if (this.smRecord) {
                    let customDataParam = angular.copy(this.smRecord);
                    customDataParam.supplier = customDataParam.vnumber;
                    this.loadCustomElementsData(customDataParam, false);
                }
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    /** Disable and enable field based on SM type */
    enableDisableField() {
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

        let uiLayout = { "criticalView": criticalView, "adminDrawerView": adminDrawerView };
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
                let warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    emptySiteInfo() {
        // addressTab
        this.smRecord.vnumber = '';
        this.smRecord.siteCode = '';
        this.smRecord.businessUnit = '';
        this.smRecord.add1 = '';
        this.smRecord.add2 = '';
        this.smRecord.add3 = '';
        this.smRecord.city = '';
        this.smRecord.state = '';
        this.smRecord.zip = '';
        this.smRecord.province = '';
        this.smRecord.county = '';
        this.smRecord.country = '';
        this.smRecord.phone = '';
        this.smRecord.fax = '';
        this.smRecord.www = '';
        this.smRecord.contact1 = '';
        this.smRecord.contact1Phone = '';
        this.smRecord.contact1Email = '';
        this.smRecord.contact2 = '';
        this.smRecord.contact2Phone = '';
        this.smRecord.contact2Email = '';
        this.smRecord.add4 = '';
        this.smRecord.add5 = '';
        this.smRecord.add6 = '';
        this.smRecord.hostSiteId = '';
        this.smRecord.entidDCageCode = '';
        this.smRecord.entidLdDoDaac = '';
        this.smRecord.entidUnDuns = '';
    }

    setDefaultValues() {
        this.smRecord.vnumber = this.domain.currentSupplierNumber;
        this.smRecord.siteCode = '';
        this.smRecord.businessUnit = this.domain.supplierBusinessUnit;
        this.smRecord.useForReports = 'F';
        this.smRecord.rstatus = 'A';
        this.smRecord.iacDCageCode = 'F';
        this.smRecord.iacLbAnsiTi220 = 'F';
        this.smRecord.iacLdDoDaac = 'F';
        this.smRecord.iacLhEhibcc = 'F';
        this.smRecord.iacUnDuns = 'F';
        this.smRecord.iacEanUcc0 = 'F';
        this.smRecord.iacEanUcc1 = 'F';
        this.smRecord.iacEanUcc2 = 'F';
        this.smRecord.iacEanUcc3 = 'F';
        this.smRecord.iacEanUcc4 = 'F';
        this.smRecord.iacEanUcc5 = 'F';
        this.smRecord.iacEanUcc6 = 'F';
        this.smRecord.iacEanUcc7 = 'F';
        this.smRecord.iacEanUcc8 = 'F';
        this.smRecord.iacEanUcc9 = 'F';
        this.smRecord.codeUsedForUid = 'F';
        this.smRecord.codeUsedForUid = 'F';
        this.smRecord.gvendorSitesPk = 0;
        this.smRecord.supplier = this.domain.currentSupplierNumber;
        this.smRecord.supplierName = this.domain.currentSupplier.supplierName;

        // SrSetup for default contact info
        let params = {
            "businessUnit":     this.domain.supplierBusinessUnit,
            "supplierCategory": this.domain.currentSupplier.srCategory
        };
        this.dataService.getSrSetup(params).then(data => {
            $log.info("getSrSetup result", data);
            this.smRecord.defaultInternalContact1 = data.data.supplierCategory.defaultInternalContact1;
            this.smRecord.defaultInternalContact2 = data.data.supplierCategory.defaultInternalContact2;
        });
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V" || !this.userCanEdit) {
            this.setScreenViewOnly();
        }
    }

    // toggleReport(){
    //     $log.info("toggle xD");
    //     if((this.smRecord.isOnlySiteCode || !this.smRecord.listHasAddress) && (this.smRecord.useForReports == "F")){
    //         this.smRecord.useForReports = 'T';
    //     }
    // }

    gotoAddress() {
        this.smRecord = angular.copy(this.addressList[this.addressIdx]);
        this.smRecord.isSmUpdating = "T";
        this.smRecord.isSmCreating = "F";
        this.domain.dataEdited = false;
        this.addressEdited = false;
        this.disableDelete = false;
        // if (this.smRecord.useForReports == 'T') {
        //     this.lookUpUIElementById.useForReports.isReadOnly = true;
        // } else {
        //     this.lookUpUIElementById.useForReports.isReadOnly = false;
        // }
        // this.lookUpUIElementById.siteCode.isReadOnly = false;
        //this.assignViewDataSources(this.criticalView, this.adminDrawerView);

        if ((!this.activateBySiteCode) && (this.smRecord.siteCode == this.userData.businessUnitObj.defaultSiteCode)) {
            this.setScreenViewOnly();
        } else {
            if (this.isSmAddressViewOnly) {
                this.setScreenViewOnly();
            } else {
                this.enableFields();
            }
        }
        if (this.smRecord) {
            let customDataParam = angular.copy(this.smRecord);
            customDataParam.supplier = customDataParam.vnumber;
            this.loadCustomElementsData(customDataParam, false);
        }
    }

    cancelAddress() {
        if (this.addressList.length > 0 && this.addressIdx != -1) {
            this.smRecord = angular.copy(this.addressList[this.addressIdx]);
        }
        this.smRecord.isSmUpdating = "T";
        this.smRecord.isSmCreating = "F";
        this.domain.dataEdited = false;
        this.addressEdited = false;

        if ((!this.activateBySiteCode) && (this.smRecord.siteCode == this.userData.businessUnitObj.defaultSiteCode)) {
            this.setScreenViewOnly();
        } else {
            if (this.isSmAddressViewOnly) {
                this.setScreenViewOnly();
            } else {
                this.enableFields();
            }
        }
    }

    enableFields() {
        this.isSmAddressViewOnly = false;
        let enable = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.lookUpUIElementById.siteCode.isReadOnly = (this.smRecord && (this.smRecord.isSmUpdating == 'T'));
        this.lookUpUIElementById.useForReports.isReadOnly = (this.smRecord && (this.smRecord.useForReports == "T" || this.smRecord.isOnlySiteCode));
        this.lookUpUIElementById.hostSiteId.isReadOnly = !enable;
        this.lookUpUIElementById.add1.isReadOnly = !enable;
        this.lookUpUIElementById.add2.isReadOnly = !enable;
        this.lookUpUIElementById.add3.isReadOnly = !enable;
        this.lookUpUIElementById.city.isReadOnly = !enable;
        this.lookUpUIElementById.state.isReadOnly = !enable;
        this.lookUpUIElementById.zip.isReadOnly = !enable;
        this.lookUpUIElementById.province.isReadOnly = !enable;
        this.lookUpUIElementById.county.isReadOnly = !enable;
        this.lookUpUIElementById.country.isReadOnly = !enable;
        this.lookUpUIElementById.phone.isReadOnly = !enable;
        this.lookUpUIElementById.fax.isReadOnly = !enable;
        this.lookUpUIElementById.www.isReadOnly = !enable;
        this.lookUpUIElementById.internalContact.isReadOnly = !enable;
        this.lookUpUIElementById.internalContact2.isReadOnly = !enable;
        this.lookUpUIElementById.contact1.isReadOnly = !enable;
        this.lookUpUIElementById.contact1Phone.isReadOnly = !enable;
        this.lookUpUIElementById.contact1Email.isReadOnly = !enable;
        this.lookUpUIElementById.qualityContact.isReadOnly = !enable;
        this.lookUpUIElementById.contact2Phone.isReadOnly = !enable;
        this.lookUpUIElementById.contact2Email.isReadOnly = !enable;
        this.lookUpUIElementById.add4.isReadOnly = !enable;
        this.lookUpUIElementById.add5.isReadOnly = !enable;
        this.lookUpUIElementById.add6.isReadOnly = !enable;
        this.lookUpUIElementById.entidDCageCode.isReadOnly = !enable;
        this.lookUpUIElementById.entidLdDoDaac.isReadOnly = !enable;
        this.lookUpUIElementById.entidUnDuns.isReadOnly = !enable;
        this.assignViewDataSources(this.criticalView, this.adminDrawerView);

        // this.defaultUiFields();
        // this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        // this.lookUpUIElementById.siteCode.isReadOnly = false;
        // if (this.smRecord.useForReports == 'T') {
        //     this.lookUpUIElementById.useForReports.isReadOnly = true;
        // } else {
        //     this.lookUpUIElementById.useForReports.isReadOnly = false;
        // }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmAddressViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        this.assignViewDataSources(this.criticalView, this.adminDrawerView);
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    createAddress() {
        this.emptySiteInfo();
        this.setDefaultValues();
        this.smRecord.isSmUpdating = "F";
        this.smRecord.isSmCreating = "T";
        this.enableFields();
        this.dataModified();
    }

    canDelete() {
        if (this.isSmAddressViewOnly || this.addressEdited) {
            return false;
        }

        // TWJ-9531 - If only one address record exists, then allow the user to delete it without checking the useForReports flag for the BU that is not activated by site code
        if (this.addressList && this.addressList.length === 1 && this.addressList[0].siteCode != 'N/A') {
            return true;
        }

        return !this.smRecord || this.smRecord.useForReports !== 'T';
    }

    getSiteDetails() {
        $log.info("getSiteDetails");
        let params = {
            "businessUnit":   this.domain.supplierBusinessUnit,
            "siteCode":       this.domain.currentSiteCode,
            "supplierNumber": this.domain.currentSupplierNumber
        };
        this.smAddressService.getSiteDetails(params).then(data => {
            this.addressList = [];
            this.smRecord = data ? data : {};
            let s = angular.copy(this.smRecord);
            this.addressList.push(s);
            this.addressIdx = 0;
            this.smRecord.isSmUpdating = "T";
            this.smRecord.isSmCreating = "F";
            this.assignViewDataSources(this.criticalView, this.adminDrawerView);
        });
    }

    getSiteDetailsList() {
        $log.info("getSiteDetailsList");
        let params = {
            "businessUnit":   this.domain.supplierBusinessUnit,
            "supplierNumber": this.domain.currentSupplierNumber
        };
        var self = this;
        this.smAddressService.getSiteDetailsList(params).then( data => {
            $log.info("getSiteDetailsList: ", data);
            if (data.message) {
                this.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.addressList = data.addressDtoList;
                self.addressIdx = -1;
                if (self.addressList && self.addressList.length) {
                    self.addressIdx = 0;
                    self.gotoAddress();
                }
                //else {
                //    self.createAddress();
                //}
            }
        });
    }

    validateInternalContact1() {
        this.validateInternalContact("defaultInternalContact1");
    }

    validateInternalContact2() {
        this.validateInternalContact("defaultInternalContact2");
    }

    isSingleCase(value) {
        if ( value == value.toUpperCase() ) {
            return null;
        } else if ( value == value.toLowerCase() ) {
            return null;
        } else {
            return this.vari[0].INVALID_MIXED;
        }
    }

    validateInternalContact(id) {
        $log.info("validateInternalContact: ", this.smRecord[id]);
        if ( this.smRecord[id] ) {
            // Check for mixed case
            this.warningMessage = this.isSingleCase(this.smRecord[id]);
            if ( this.warningMessage ) {
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.smRecord[id] = "";
            } else {
                let params = {
                    "loginId": this.smRecord[id]
                };
                this.smAddressService.validateInternalContact(params).then(data =>{
                    $log.info('validateInternalContact', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.smRecord[id] = "";
                    }
                });
            }
        }
    }

    validateContactsOnSave() {
        if (this.smRecord.defaultInternalContact2 != null && this.smRecord.defaultInternalContact1 == null) {
            let warningMessage = this.getVariMessage("ENTER_PRIMARY_CONTACT");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#internalContact').focus();
            });
            return false;
        }
        return true;
    }

    hasPrevious() {
        if (this.addressList && this.addressList.length && this.addressIdx > 0) {
            return true;
        }
        return false;
    }

    hasNext() {
        if (this.addressList && this.addressList.length && this.addressIdx < (this.addressList.length - 1)) {
            return true;
        }
        return false;
    }

    first() {
        this.addressIdx = 0;
        this.gotoAddress();
    }

    prev() {
        this.addressIdx--;
        this.gotoAddress();
    }

    next() {
        this.addressIdx++;
        this.gotoAddress();
    }

    last() {
        this.addressIdx = this.addressList.length - 1;
        this.gotoAddress();
    }

    openLoginIdFindFormForPrimaryInternalContact() {
        this.loginIdFindFromData = 'defaultInternalContact1';

        this.openLoginIdFindForm();
    }

    openLoginIdFindFormForSecondaryInternalContact() {
        this.loginIdFindFromData = 'defaultInternalContact2';

        this.openLoginIdFindForm();
    }

    openLoginIdFindForm() {
        this.findFormLoaded.loginId = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this, false);
        }, 0);
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.smRecord[this.loginIdFindFromData] = selectedRowsData[0].loginId;
            this.dataModified();
        }
    }

    drilldownInternalContact1() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.smRecord.defaultInternalContact1, this.vari[0].INTERNAL_CONTACT, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    drilldownInternalContact2() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.smRecord.defaultInternalContact2, this.vari[0].INTERNAL_CONTACT2, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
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
                                            this.cancelAddress();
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

export default SmAddressController;
