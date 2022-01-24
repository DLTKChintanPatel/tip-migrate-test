// LINT_TAG 61A02DFF18B980A6AFFC13DD103D9C08A66E9B9E404103C36AD253681D692B78
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class SmReportSetupController extends SupplierMasterController {
    constructor(smReportSetupService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, suppliercategorydomain) {
        super('smReportSetup', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.stateParams = $stateParams;
        this.stateName = $state.current.name;
        this.location = $location;
        this.smReportSetupService = smReportSetupService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.isFromSupplierCategoryUIConfig = false;
        if (this.stateName.includes('suppliercategoryuiconfig')) {
            this.isFromSupplierCategoryUIConfig = true;
            this.domain.clear();
            this.smRecord = {};
            this.supplierCategoryDomain = suppliercategorydomain;
            this.domain.setSupplierReadOnly(true);
            this.setScreenViewOnly();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.setLanguageFromUiConfiguration();
        } else {
            if (this.domain.isAuthorizedAccess) {
                this.validateUnAuthorizedAccess("SRtsReportSetup7");
            }
        }
        this.userData = this.dataService.getUser().getUserData();
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        let self = this;

        if (!this.domain.accessMap.tsReportSetup7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsReportSetup7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.setReportViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || this.domain.getSupplierBusinessUnit() != this.userData.businessUnit);
        this.lookupCodes = {};

        this.activate();
        this.initUISortingOptions();
        this.loadSMReportSetupData();

        if (this.vari) {
            this.populateCodes();
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.populateCodes();
            });
        }

        if (this.domain.currentSupplierNumber && this.domain.supplierBusinessUnit && this.domain.currentSiteCode) {
            this.getReportSetup();
            // $log.info("getting report setup info");
            // let vendorReportSetupRequestDTO = {
            //     "businessUnit":   this.domain.supplierBusinessUnit,
            //     "siteCode":       this.domain.currentSiteCode,
            //     "supplierNumber": this.domain.currentSupplierNumber,
            //     "rStatus":        "A",
            //     "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
            // };
            // this.dataService.getReportSetupRecord(vendorReportSetupRequestDTO)
            //     .then(data => {
            //         $log.info("reportSetup: ", data);
            //         this.smRecord = data.data;
            //         this.updateOrCreate();
            //         this.smRecord.isCommentsRevised = "F";
            //         this.lookupCodes.alertUseRate = this.smRecord.alertUseRate;
            //         this.populateCodes();
            //         this.loadUILayout();
            //     });
        } else if (!this.isFromSupplierCategoryUIConfig) {
            if (this.activateBySiteCode && !this.domain.currentSiteCode) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING;
                this.performClickOk = this.navToAddressTab;
                angular.element('#warningMess').modal('show');
            } else {
                this.emptySiteInfo();
                this.setDefaultValues();
                this.updateOrCreate();
            }
        }

        $scope.$on('SUPPLIER_CHANGED', (event) => {
            $log.info("smReportSetup SUPPLIER_CHANGED");
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.setReportViewOnly = !self.userCanEdit;
                if ( self.setReportViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            this.getReportSetup();
            // let vendorReportSetupRequestDTO = {
            //     "businessUnit":   self.domain.supplierBusinessUnit,
            //     "siteCode":       self.domain.currentSiteCode,
            //     "supplierNumber": self.domain.currentSupplierNumber,
            //     "rStatus":        "A",
            //     "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
            // };
            // self.dataService.getReportSetupRecord(vendorReportSetupRequestDTO)
            //     .then(data => {
            //         $log.info("reportSetup: ", data);
            //         self.smRecord = data.data;
            //         self.updateOrCreate();
            //         self.smRecord.isCommentsRevised = "F";
            //         self.lookupCodes.alertUseRate = self.smRecord.alertUseRate;
            //         self.loadUILayout();
            //     });
        });

        $scope.$on('SITE_CODE_CHANGED', (event) => {
            $log.info("smReportSetup SITE_CODE_CHANGED");
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.setReportViewOnly = !self.userCanEdit;
                if ( self.setReportViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            this.getReportSetup();
            // let vendorReportSetupRequestDTO = {
            //     "businessUnit":   self.domain.supplierBusinessUnit,
            //     "siteCode":       self.domain.currentSiteCode,
            //     "supplierNumber": self.domain.currentSupplierNumber,
            //     "rStatus":        "A",
            //     "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
            // };
            // self.dataService.getReportSetupRecord(vendorReportSetupRequestDTO)
            //     .then(data => {
            //         $log.info("reportSetup: ", data);
            //         self.smRecord = data.data;
            //         self.updateOrCreate();
            //         self.smRecord.isCommentsRevised = "F";
            //         self.lookupCodes.alertUseRate = self.smRecord.alertUseRate;
            //         this.populateCodes();
            //         self.loadUILayout();
            //     });
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            self.activate();
            self.getReportSetup();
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
        this.handleAdminUIPaneOpenClose("SMReportSetupParentId", displayAdminPane);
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
        this.smReportSetupData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getSmPwadmin();
    }

    getReportSetup() {
        $log.info("getting report setup info");
        let vendorReportSetupRequestDTO = {
            "businessUnit":             this.domain.supplierBusinessUnit,
            "siteCode":                 this.domain.currentSiteCode,
            "supplierNumber":           this.domain.currentSupplierNumber,
            "rStatus":                  "A",
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
        };
        let self = this;
        this.dataService.getReportSetupRecord(vendorReportSetupRequestDTO)
            .then(data => {
                $log.info("reportSetup: ", data);
                if (data.message) {
                    //this.$state.go('error', { "data": self.vari[0][data.message] });
                    this.warningMessage = self.vari[0][data.message];
                    angular.element('#warningMess').modal('show');
                } else {
                    this.smRecord = data.data;
                    this.updateOrCreate();
                    this.smRecord.isCommentsRevised = "F";
                    this.lookupCodes.alertUseRate = this.smRecord.alertUseRate;
                    this.populateCodes();
                    this.loadUILayout();
                }
            });
    }

    updateOrCreate() {
        if ( this.smRecord && !this.isFromSupplierCategoryUIConfig ) {
            this.populateCodes();
            if (this.smRecord.gvendorReportSetupPk > 0) {
                this.smRecord.isSmUpdating = "T";
                this.smRecord.isSmCreating = "F";
            } else {
                this.smRecord.isSmUpdating = "F";
                this.smRecord.isSmCreating = "T";
                this.setDefaultValues();
            }
        }
    }

    updateSMReportSetup(self) {
        console.log('updateSMReportSetup');
        // this.removeSrCategoryFromAdminDrawerView();
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let targetView = this.getViewWithoutDataSources(this.targetView);
        let printView = this.getViewWithoutDataSources(this.printView);
        let destinationView = this.getViewWithoutDataSources(this.destinationView);
        let ratingAlertView = this.getViewWithoutDataSources(this.ratingAlertView);

        let uiLayout = {
            "criticalView":    criticalView,
            "adminDrawerView": adminDrawerView,
            "targetView":      targetView,
            "printView":       printView,
            "destinationView": destinationView,
            "ratingAlertView": ratingAlertView,
        };
        let uiLayoutString = angular.toJson(uiLayout);
        this.supplierCategoryDomain.generalUILayout = uiLayoutString;
        this.supplierCategoryDomain.generalUILayoutChanged = true;
        this.supplierCategoryDomain.dataModified();
        this.supplierCategoryDomain.setOriginalSrCategorySpecificData(this.supplierCategoryDomain.srCategorySpecificData);
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsSMDrawer = {
            "helper":      'clone',
            "connectWith": '#SMReportSetupParentId .tipitem',
            'ui-floating': true,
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
                    this.updateSMReportSetup(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsCriticalView = {
            "helper":      'clone',
            "connectWith": '#SMReportSetupParentId .tipitem',
            'ui-floating': true,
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
                    this.updateSMReportSetup(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionTargetView = {
            "helper":      'clone',
            "connectWith": '#SMReportSetupParentId .tipitem',
            'ui-floating': true,
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.targetView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    this.updateSMReportSetup(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionPrintView = {
            "helper":      'clone',
            "connectWith": '#SMReportSetupParentId .tipitem',
            'ui-floating': true,
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.printView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    this.updateSMReportSetup(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionDestinationView = {
            "helper":      'clone',
            "connectWith": '#SMReportSetupParentId .tipitem',
            'ui-floating': true,
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.destinationView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    this.updateSMReportSetup(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsRatingAlertView = {
            "helper":      'clone',
            "connectWith": '#SMReportSetupParentId .tipitem',
            'ui-floating': true,
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.ratingAlertView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    this.updateSMReportSetup(self);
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
            this.sortableOptionTargetView = {
                "disabled": true,
            };
            this.sortableOptionPrintView = {
                "disabled": true,
            };
            this.sortableOptionDestinationView = {
                "disabled": true,
            };
            this.sortableOptionsRatingAlertView = {
                "disabled": true,
            };
        }
    }
    // loadUILayout() {

    //     this.defaultUiFields();
    //     let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
    //     this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //     this.assignViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
    // }

    assignViewDataSources(criticalView, adminDrawerView, targetView, printView, destinationView, ratingAlertView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(adminDrawerView);
        this.assignUILayoutDataSources(targetView);
        this.assignUILayoutDataSources(printView);
        this.assignUILayoutDataSources(destinationView);
        this.assignUILayoutDataSources(ratingAlertView);
    }

    populateCodes() {
        this.lookupCodes.alertUseRateOptions = [
            { "id": "O01", "name": this.vari[0].OVERALL_1_MONTH },
            { "id": "O03", "name": this.vari[0].OVERALL_3_MONTH },
            { "id": "O06", "name": this.vari[0].OVERALL_6_MONTH },
            { "id": "O12", "name": this.vari[0].OVERALL_12_MONTH },
            { "id": "Q01", "name": this.vari[0].QUALITY_1_MONTH },
            { "id": "Q03", "name": this.vari[0].QUALITY_3_MONTH },
            { "id": "Q06", "name": this.vari[0].QUALITY_6_MONTH },
            { "id": "Q12", "name": this.vari[0].QUALITY_12_MONTH },
            { "id": "D01", "name": this.vari[0].DELIVERY_1_MONTH },
            { "id": "D03", "name": this.vari[0].DELIVERY_3_MONTH },
            { "id": "D06", "name": this.vari[0].DELIVERY_6_MONTH },
            { "id": "D12", "name": this.vari[0].DELIVERY_12_MONTH }
        ];
        this.smRecord.alertUseRateOptions = [
            { "id": "O01", "name": this.vari[0].OVERALL_1_MONTH },
            { "id": "O03", "name": this.vari[0].OVERALL_3_MONTH },
            { "id": "O06", "name": this.vari[0].OVERALL_6_MONTH },
            { "id": "O12", "name": this.vari[0].OVERALL_12_MONTH },
            { "id": "Q01", "name": this.vari[0].QUALITY_1_MONTH },
            { "id": "Q03", "name": this.vari[0].QUALITY_3_MONTH },
            { "id": "Q06", "name": this.vari[0].QUALITY_6_MONTH },
            { "id": "Q12", "name": this.vari[0].QUALITY_12_MONTH },
            { "id": "D01", "name": this.vari[0].DELIVERY_1_MONTH },
            { "id": "D03", "name": this.vari[0].DELIVERY_3_MONTH },
            { "id": "D06", "name": this.vari[0].DELIVERY_6_MONTH },
            { "id": "D12", "name": this.vari[0].DELIVERY_12_MONTH }
        ];
    }

    defaultUiFields() {
        $log.info("defaultUiFields");
        this.adminDrawerView = [];
        this.criticalView = [
            {
                "id":                "vqualFirst",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "FIRST_NAME",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "vqualFirst",
                "maxlength":         "20",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "FIRST_NAME"
            },
            {
                "id":                "vqualLast",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "LAST_NAME",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "vqualLast",
                "maxlength":         "30",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "LAST_NAME"
            },
            {
                "id":                "vqualEmail",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "EMAIL",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "vqualEmail",
                "maxlength":         "100",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "EMAIL_ADDRESS"
            },
        ];
        this.targetView = [
            {
                "id":                "dlvrPrfmTrgt",
                "elementType":       "number",
                "displayLabelID":    "DELIVERY_PERFORMANCE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         10,
                "dataSourceName":    "smRecord",
                "bindValue":         "dlvrPrfmTrgt",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "TARGET_DELIVERY_PERFORMANCE"
            },
            {
                "id":                "qltyPrfmTrgt",
                "elementType":       "number",
                "displayLabelID":    "QUALITY_PERFORMANCE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         10,
                "dataSourceName":    "smRecord",
                "bindValue":         "qltyPrfmTrgt",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "TARGET_QUALITY_PERFORMANCE"
            },
        ];
        this.printView = [
            {
                "id":                "destByPrinter",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "PRINT_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "letterGroup",
                "maxlength":         "3",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PRINT_GROUP"
            },
        ];
        this.destinationView = [
            {
                "id":                "destByPrinter",
                "elementType":       "checkbox",
                "displayLabelID":    "PRINTER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "smRecord",
                "ngChangeEventName": "destinationPrinterModified",
                "bindValue":         "destByPrinter",
                "helpdoc_key":       "PRINTER"
            },
            {
                "id":                "destByEmail",
                "elementType":       "checkbox",
                "displayLabelID":    "EMAIL",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "smRecord",
                "ngChangeEventName": "destinationEmailModified",
                "bindValue":         "destByEmail",
                "helpdoc_key":       "EMAIL_ADDRESS"
            },
        ];
        this.ratingAlertView = [
            {
                "id":                "useAlertRating",
                "elementType":       "checkbox",
                "displayLabelID":    "OVERWRITE_DEFAULT_RATING_ALERT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "useAlertRating",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "RATING_ALERT_NOTIFICATION"
            },
            {
                "id":                "ratingAlertUser",
                "elementType":       "mixedcasesearchableinput",
                "displayLabelID":    "EMAIL_LOGIN",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "smRecord",
                "bindValue":         "ratingAlertUser",
                "maxlength":         8,
                "ngChangeEventName": "dataModified",
                "ngClickEventName":  "openloginIdFind",
                "helpdoc_key":       "RATING_ALERT_NOTIFICATION"
            },
            {
                "id":                "alertUseRate",
                "elementType":       "dropdownOper",
                "displayLabelID":    "NOTIFICATION_RATING",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "bindValue":         "alertUseRate",
                "dataSourceName":    "smRecord",
                "dropdownselection": "alertUseRateOptions",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "RATING_ALERT_NOTIFICATION"
            },
            {
                "id":                "alertRatingPercnt",
                "elementType":       "number",
                "displayLabelID":    "SEND_RATING_ALERT_NOTIFICATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         10,
                "dataSourceName":    "smRecord",
                "bindValue":         "alertRatingPercnt",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "RATING_ALERT_NOTIFICATION"
            }
        ];
        this.standardView = [];
        if (this.isFromSupplierCategoryUIConfig && this.supplierCategoryDomain) {
            [ ...this.criticalView,
                ...this.targetView,
                ...this.printView,
                ...this.destinationView,
                ...this.ratingAlertView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "supplierCategoryDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    destinationPrinterModified() {
        if (this.smRecord.destByPrinter == 'T') {
            this.smRecord.destByEmail = 'F';
        } else {
            this.smRecord.destByPrinter = 'T';
        }

        this.domain.dataEdited = true;
    }

    destinationEmailModified() {
        if (this.smRecord.destByEmail == 'T') {
            this.smRecord.destByPrinter = 'F';
        } else {
            this.smRecord.destByEmail = 'T';
        }

        this.domain.dataEdited = true;
    }

    dataModified() {
        this.domain.dataEdited = true;
    }

    loadSMReportSetupData() {
        this.bindDataToScreen();
    }

    processReportSetup(path) {
        this.location.path(path);
    }

    /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        this.loadUILayout();
    }

    navigateToReportSetup(params) {
        this.$state.go('app.suppliermaster.smreportsetup', params);
    }

    saveData() {
        var self = this;
        if (this.validateRequiredField()) {
            //this.smRecord.alertUseRate = this.lookupCodes.alertUseRate;
            if (this.smRecord.vqualEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(this.smRecord.vqualEmail)) {
                self.warningMessage = self.getVariMessage(this.vari[0].PLEASE_ENTER_A_VALID_EMAIL);
                angular.element('#warningMess').modal('show');
                return;
            }
            this.smRecord.businessUnit = this.smRecord.businessUnit ? this.smRecord.businessUnit : this.domain.getSupplierBusinessUnit();
            let smRecordParams = angular.copy(this.smRecord);
            smRecordParams.supplier = this.domain.getCurrentSupplierNumber();
            smRecordParams.siteCode = this.activateBySiteCode == true ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode;
            smRecordParams.rstatus = 'A';
            this.dataService.saveReportSetupRecord(smRecordParams)
                .then(data => {
                    $log.info('Received: ', data);
                    let message = data.data.message;
                    if (message) {
                        self.warningMessage = self.getVariMessage(message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.saveCustomElementsData(data.data.smRecord, false).then(() => {
                            self.smRecord = data.data.smRecord;
                            self.updateOrCreate();
                            self.eraseRedBorders();
                            this.domain.dataEdited = false;
                            self.assignViewDataSources(this.criticalView, this.adminDrawerView, this.targetView, this.printView, this.destinationView, this.ratingAlertView);
                            // this.getSrSetupRecord(this.smRecord).then(data => {
                            //     this.domain.setSrSetup(data);
                            this.loadUILayout();
                            // });
                        });
                    }
                });
        } else {
            this.drawRedBorders();
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.setReportViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.standardView, this.adminDrawerView, this.targetView, this.printView, this.destinationView, this.ratingAlertView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.standardView, this.adminDrawerView, this.targetView, this.printView, this.destinationView, this.ratingAlertView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.standardView, this.adminDrawerView, this.targetView, this.printView, this.destinationView, this.ratingAlertView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSrCategoryUiConfig);
    }

    setTypeCodes() {
        // let self = this;
        // if (self.lookUpUIElementById) {
        //     self.lookUpUIElementById.supplierType.validationType = self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.vendorTypeValidate;
        // }
    }

    updateSrCategoryUiConfig(scope) {
        let self = scope;
        self.supplierCategoryDomain.dataModified();
        self.supplierCategoryDomain.setOriginalSrCategorySpecificData(self.supplierCategoryDomain.srCategorySpecificData);
    }

    /**Validate required fields */
    validateRequiredField() {
        let isValid = true;
        if (this.smRecord.useAlertRating == "T") {
            if (!this.smRecord.ratingAlertUser || !this.smRecord.alertRatingPercnt) {
                isValid = false;
                this.lookUpUIElementById["ratingAlertUser"].isRequired = true;
                this.lookUpUIElementById["alertRatingPercnt"].isRequired = true;
            }
        } else {
            this.lookUpUIElementById["ratingAlertUser"].isRequired = false;
            this.lookUpUIElementById["alertRatingPercnt"].isRequired = false;
        }
        if ( !this.smRecord.alertUseRate ) {
            isValid = false;
            this.lookUpUIElementById["alertUseRate"].isRequired = true;
        }

        // if (this.lookUpUIElementById["useAlertRating"].isRequired && !this.smRecord.useAlertRating) {
        //     isValid = isValid ? false : isValid;
        // }
        // if (this.lookUpUIElementById["alertUseRate"].isRequired && !this.smRecord.alertUseRate) {
        //     isValid = isValid ? false : isValid;
        // }
        if (!isValid) {
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS'];
            angular.element('#warningMess').modal('show');
        }

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders() {
        $log.info("drawRedBorders");
        if (this.lookUpUIElementById["alertUseRate"].isRequired && !this.lookupCodes.alertUseRate) {
            this.lookUpUIElementById["alertUseRate"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["alertUseRate"].drawRedBorder = false;
        }
        if (this.lookUpUIElementById["ratingAlertUser"].isRequired && !this.smRecord.ratingAlertUser) {
            this.lookUpUIElementById["ratingAlertUser"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["ratingAlertUser"].drawRedBorder = false;
        }
        if (this.lookUpUIElementById["alertRatingPercnt"].isRequired && !this.smRecord.alertRatingPercnt) {
            this.lookUpUIElementById["alertRatingPercnt"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["alertRatingPercnt"].drawRedBorder = false;
        }
    }

    /**Draw red borders around required fields. */
    eraseRedBorders() {
        this.lookUpUIElementById["alertUseRate"].drawRedBorder = false;
        this.lookUpUIElementById["alertRatingPercnt"].drawRedBorder = false;
        this.lookUpUIElementById["ratingAlertUser"].drawRedBorder = false;
    }

    /**Draw red asterisk after field label */
    drawAsterisks() {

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
                "screenName":   'smReportSetup',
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
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.targetView, uiLayoutObj.printView, uiLayoutObj.destinationView, uiLayoutObj.ratingAlertView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.targetView, this.printView, this.destinationView, this.ratingAlertView, this.standardView, this.adminDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.targetView) {
                            this.targetView = this.mergeUiLayout(uiLayoutObj.targetView, this.targetView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.printView) {
                            this.printView = this.mergeUiLayout(uiLayoutObj.printView, this.printView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.destinationView) {
                            this.destinationView = this.mergeUiLayout(uiLayoutObj.destinationView, this.destinationView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.ratingAlertView) {
                            this.ratingAlertView = this.mergeUiLayout(uiLayoutObj.ratingAlertView, this.ratingAlertView, allSavedElements, allDefaultElements);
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
                this.assignViewDataSources(this.criticalView, this.adminDrawerView, this.targetView, this.printView, this.destinationView, this.ratingAlertView);
                let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView, this.targetView, this.printView, this.destinationView, this.ratingAlertView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.enableDisableField();
                if (this.smRecord) {
                    if ((this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW')) {
                        this.setScreenViewOnly();
                    }
                }
                this.drawAsterisks();
                this.applyMenuItemAccess();
                if ( this.setReportViewOnly ) {
                    this.setScreenViewOnly();
                }
                // $('#comments').attr('contenteditable', !this.lookUpUIElementById["comments"].isReadOnly);
                if (this.isFromSupplierCategoryUIConfig) {
                    this.setScreenViewOnly();
                    this.uiConfigSetup();
                } else {
                    this.loadCustomElementsData(this.smRecord, false);
                }
                this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.targetView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.printView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.destinationView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.ratingAlertView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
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
        let targetView = this.getViewWithoutDataSources(this.targetView);
        let printView = this.getViewWithoutDataSources(this.printView);
        let destinationView = this.getViewWithoutDataSources(this.destinationView);
        let ratingAlertView = this.getViewWithoutDataSources(this.ratingAlertView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = { "criticalView": criticalView, "targetView": targetView, "printView": printView, "destinationView": destinationView, "ratingAlertView": ratingAlertView, "standardView": standardView, "adminDrawerView": adminDrawerView };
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

    enableDisableField() {
        // Do nothing for this screen
    }

    emptySiteInfo() {
        // reportsetupTab
        this.smRecord.supplier = this.domain.getCurrentSupplierNumber();
        this.smRecord.siteCode = '';
        this.smRecord.businessUnit = '';
        this.smRecord.vqualLast = '';
        this.smRecord.vqualLast = '';
        this.smRecord.vqualEmail = '';
        this.smRecord.dlvrPrfmTrgt = 0;
        this.smRecord.qltyPrfmTrgt = 0;
        this.smRecord.letterGroup = '';
        this.smRecord.ratingAlertUser = '';
        this.smRecord.alertUseRate = '';
        this.smRecord.alertRatingPercnt = '';
        this.smRecord.useAlertRating = '';
        this.smRecord.gvendorReportSetupPk = 0;
    }

    setDefaultValues() {
        this.smRecord.businessUnit = this.userData.businessUnit;

        this.smRecord.RStatus = 'I';
        this.smRecord.destByPrinter = 'F';
        this.smRecord.destByEmail = 'T';
        this.smRecord.destByFax = 'F';
        this.smRecord.useAlertRating = 'F';

        //private String letterGroup;
        //private String ratingAlertUser;

        let params = {
            "businessUnit":     this.domain.supplierBusinessUnit,
            "supplierCategory": this.domain.currentSupplier.srCategory
        };
        this.dataService.getSrSetup(params).then(data => {
            $log.info("getSrSetup result", data);
            this.smRecord.defaultInternalContact1 = data.data.supplierCategory.defaultInternalContact1;
            this.smRecord.defaultInternalContact2 = data.data.supplierCategory.defaultInternalContact2;
            this.smRecord.alertUseRate = data.data.supplierCategory.alertUseRate;
            this.smRecord.ratingAlertUser = data.data.supplierCategory.ratingAlertUser;
            this.smRecord.dlvrPrfmTrgt = data.data.supplierCategory.gblDlvrPrfmTrgt;
            this.smRecord.qltyPrfmTrgt = data.data.supplierCategory.gblQltyPrfmTrgt;
            this.setHeaderInfo(this.smRecord);
        });

        // let srCategoryReRequestDTO = {
        //     loginId: this.userData.loginId,
        //     businessUnit: this.userData.businessUnit,
        //     supplierCategory: this.domain.smRecords.smResults ? this.domain.smRecords.smResults.srCategory : null
        // };
        // this.dataService.getSrCategoryData(srCategoryReRequestDTO)
        //     .then(data => {
        //         if (data.data.supplierCategory) {
        //             this.smRecord.alertUseRate = data.data.supplierCategory.alertUseRate;
        //             this.smRecord.ratingAlertUser = data.data.supplierCategory.ratingAlertUser;
        //             this.smRecord.dlvrPrfmTrgt = data.data.supplierCategory.gblDlvrPrfmTrgt;
        //             this.smRecord.qltyPrfmTrgt = data.data.supplierCategory.gblQltyPrfmTrgt;
        //             this.setHeaderInfo(this.smRecord);
        //         }
        //     });
    }
    getSrCategoryData(params) {
        return this.doPut('configuration/suppliercategory/get', params);
    }

    clearFields() {
        if (!this.isFromSupplierCategoryUIConfig) {
            this.emptySiteInfo();
            this.setDefaultValues();
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
        }
    }

    updateViews() {
        $log.info('updateViews');
        // this.commentsAttachSettings.attachmentGrp = this.smRecord.attachmentGrp;
        // this.loadMemoText();
        this.assignViewDataSources(this.criticalView, this.adminDrawerView, this.targetView, this.printView, this.destinationView, this.ratingAlertView);
    }

    // setScreenViewOnly() {
    //     this.setReportViewOnly = true;
    //     let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
    //     super.setScreenViewOnly(combinedArrayOfAllSection);
    // }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    openloginIdFind() {
        openLoginIdFindForm(this);
        angular.element("#loginIdQuery").modal("show");
    }

    loginIdFindFormGridClickOK(rows) {
        if (rows && rows.length > 0) {
            this.smRecord.ratingAlertUser = rows[0].loginId;
            angular.element("#loginIdQuery").modal("hide");
            this.dataModified();
        }
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        } else {
            angular.element("#warningMess").modal('hide');
        }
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

    // onNotificationRatingChange(bindValue, id) {

    //     this.smLineItem.src = 2;
    //     $log.info('we are here');
    //     this.getSupplierSubtiers()
    //         .then(data => {
    //             $log.info('Received: ', data);
    //             if (data.subtierSuppliers.length > 0) {
    //                 this.warningMessage = "Warning: Supplier Number " + this.smRecord.supplier + " " + this.vari[0]["SM_SUBTIER_WARNING"];
    //                 angular.element('#warningMess').modal('show');
    //             }
    //         });
    // }
}
export default SmReportSetupController;
