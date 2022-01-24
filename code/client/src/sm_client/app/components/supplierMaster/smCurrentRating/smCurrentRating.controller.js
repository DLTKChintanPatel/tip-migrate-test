// LINT_TAG 8B43E2B1DBB9B52E1A68AFF41E15E849E6D9272832271725EF14FF9C36F87865
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class SmCurrentRatingController extends SupplierMasterController {
    constructor(smCurrentRatingService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $element, $timeout, messageDialogBoxService, suppliercategorydomain) {
        super('smCurrentRating', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $element, $timeout, $location);
        this.messageDialogBoxService = messageDialogBoxService;
        this.stateParams = $stateParams;
        this.stateName = $state.current.name;
        this.location =  $location;
        this.smCurrentRatingService = smCurrentRatingService;
        this.domain = suppliermasterdomain;
        this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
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
                this.validateUnAuthorizedAccess("SRtsCurrentRatings7");
            }
        }
        this.isSmCurrentRatingViewOnly();
        this.activate();
        this.initUISortingOptions();
        this.loadSMCurrentRatingData();

        let self = this;
        $scope.$on('SITE_CODE_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            if (self.suppliermasterSelectedRow) {
                self.isSmCurrentRatingViewOnly();
                self.loadCurrentRatings();
            }
        });

        $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            if (self.suppliermasterSelectedRow) {
                self.isSmCurrentRatingViewOnly();
                self.loadCurrentRatings();
            }
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            self.cancelClick();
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

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("SMReportSetupParentId", displayAdminPane);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "supplierCategoryDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    updateSMCurrentRating(self) {
        console.log('updateSMCurrentRating');
        // this.removeSrCategoryFromAdminDrawerView();
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let ratingSummary = this.getViewWithoutDataSources(this.ratingSummary);
        let ratingGoals = this.getViewWithoutDataSources(this.ratingGoals);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {
            "criticalView":    criticalView,
            "ratingSummary":   ratingSummary,
            "ratingGoals":     ratingGoals,
            "adminDrawerView": adminDrawerView
        };
        let uiLayoutString = angular.toJson(uiLayout);
        this.supplierCategoryDomain.generalUILayout = uiLayoutString;
        this.supplierCategoryDomain.generalUILayoutChanged = true;
        this.supplierCategoryDomain.dataModified();
        this.supplierCategoryDomain.setOriginalSrCategorySpecificData(this.supplierCategoryDomain.srCategorySpecificData);
    }

    activate() {
        super.activate();
        this.lookUp = {};
        this.orignalSmRecord = {};
    }

    isSmCurrentRatingViewOnly() {
        if (!this.domain.accessMap.tsCurrentRatings7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsCurrentRatings7 == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        if (this.domain.currentSupplier && this.domain.currentSupplier.businessUnit && this.domain.currentSupplier.businessUnit != this.userData.businessUnit) {
            this.userCanEdit = false;
        }
        this.smCurrentRatingViewOnly = (!this.userCanEdit);
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsSMDrawer = {
            "connectWith": '#SMCurrentRatingParentId .tipitem',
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
                    this.updateSMCurrentRating(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#SMCurrentRatingParentId .tipitem',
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
                    this.updateSMCurrentRating(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsRatingSummaryView = {
            "connectWith": '#SMCurrentRatingParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.ratingSummary.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    this.updateSMCurrentRating(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsRatingGoalsView = {
            "connectWith": '#SMCurrentRatingParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.ratingGoals.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    this.updateSMCurrentRating(self);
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
            this.sortableOptionsRatingSummaryView = {
                "disabled": true,
            };
            this.sortableOptionsRatingGoalsView = {
                "disabled": true,
            };
        }
    }

    assignViewDataSources(criticalView, ratingSummary, adminDrawerView, ratingGoals) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(ratingSummary);
        this.assignUILayoutDataSources(adminDrawerView);
        this.assignUILayoutDataSources(ratingGoals);
    }

    defaultUiFields() {
        this.adminDrawerView = [

        ];
        this.criticalView = [
            {
                "id":                "businessUnit",
                "elementType":       "input",
                "displayLabelID":    "BUSINESS_UNIT",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "businessUnit",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "BUSINESS_UNIT"
            },
            {
                "id":                "ratingMonth",
                "elementType":       "input",
                "displayLabelID":    "MONTH",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "ratingMonth",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "MONTH"
            },
            {
                "id":                "ratingYear",
                "elementType":       "input",
                "displayLabelID":    "YEAR",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "ratingYear",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "YEAR"
            },
            {
                "id":                "riActivity",
                "elementType":       "input",
                "displayLabelID":    "RI_ACTIVITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "riActivity",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "RI_ACTIVITY"
            },
            {
                "id":                "poActivity",
                "elementType":       "input",
                "displayLabelID":    "PO_ACTIVITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "poActivity",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PO_ACTIVITY"
            },
            {
                "id":                "ncActivity",
                "elementType":       "input",
                "displayLabelID":    "NC_ACTIVITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "ncActivity",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "NC_ACTIVITY"
            }
        ];

        this.ratingSummary = [
            {

                "id":                "overall1Month",
                "elementType":       "input",
                "displayLabelID":    "OVERALL_1_MONTH",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "overall1Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "OVERALL_1_MONTH"
            },
            {
                "id":                "delivery1Month",
                "elementType":       "input",
                "displayLabelID":    "DELIVERY_1_MONTH",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "delivery1Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "DELIVERY_1_MONTH"
            },
            {
                "id":                "quality1Month",
                "elementType":       "input",
                "displayLabelID":    "QUALITY_1_MONTH",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "quality1Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "QUALITY_1_MONTH"
            },
            {
                "id":                "overall3Month",
                "elementType":       "input",
                "displayLabelID":    "OVERALL_3_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "overall3Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "OVERALL_3_MONTH"
            },
            {
                "id":                "delivery3Month",
                "elementType":       "input",
                "displayLabelID":    "DELIVERY_3_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "delivery3Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "DELIVERY_3_MONTH"
            },
            {
                "id":                "quality3Month",
                "elementType":       "input",
                "displayLabelID":    "QUALITY_3_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "quality3Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "QUALITY__3_MONTH"
            },
            {
                "id":                "overall6Month",
                "elementType":       "input",
                "displayLabelID":    "OVERALL_6_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "overall6Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "OVERALL_6_MONTH"
            },
            {
                "id":                "delivery6Month",
                "elementType":       "input",
                "displayLabelID":    "DELIVERY_6_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "delivery6Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "DELIVERY_6_MONTH"
            },
            {
                "id":                "quality6Month",
                "elementType":       "input",
                "displayLabelID":    "QUALITY_6_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "quality6Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "QUALITY_6_MONTH"
            },
            {
                "id":                "overall12Month",
                "elementType":       "input",
                "displayLabelID":    "OVERALL_12_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "overall12Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "OVERALL_12_MONTH"
            },
            {
                "id":                "delivery12Month",
                "elementType":       "input",
                "displayLabelID":    "DELIVERY_12_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "delivery12Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "DELIVERY_12_MONTH"
            },
            {
                "id":                "quality12Month",
                "elementType":       "input",
                "displayLabelID":    "QUALITY_12_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "currentRating",
                "bindValue":         "quality12Month",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "QUALITY_12_MONTH"
            }
        ];
        this.ratingGoals = [
            {
                "id":                "VNumberGoal",
                "elementType":       "number",
                "displayLabelID":    "NUMERIC",
                "integerLen":        10,
                "floatLen":          2,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "orignalSmRecord",
                "bindValue":         "vnumberGoal",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "NUMERIC"
            },
            {
                "id":                "VPercentGoal",
                "elementType":       "number",
                "displayLabelID":    "PCT_IMPROVEMENT",
                "integerLen":        10,
                "floatLen":          2,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "orignalSmRecord",
                "bindValue":         "vpercentGoal",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "PERCENTAGE_IMPROVEMENT"
            },
        ];
        if (this.isFromSupplierCategoryUIConfig && this.supplierCategoryDomain) {
            [ ...this.criticalView,
                ...this.ratingSummary,
                ...this.ratingGoals,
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
                "screenName":   'smCurrentRating',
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
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.ratingSummary, uiLayoutObj.ratingGoals, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.ratingSummary, this.ratingGoals, this.adminDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.ratingSummary) {
                            this.ratingSummary = this.mergeUiLayout(uiLayoutObj.ratingSummary, this.ratingSummary, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.ratingGoals) {
                            this.ratingGoals = this.mergeUiLayout(uiLayoutObj.ratingGoals, this.ratingGoals, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    this.defaultUiFields();
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + srCategory);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals);
                let combinedArrayOfAllSection = [ this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.enableDisableField();
                if (this.smRecord) {
                    if ((this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW')) {
                        this.setScreenViewOnly();
                    }
                }
                this.drawAsterisks();
                this.applyMenuItemAccess();
                if ( this.smCurrentRatingViewOnly ) {
                    this.setScreenViewOnly();
                }
                if (this.isFromSupplierCategoryUIConfig) {
                    this.setScreenViewOnly();
                    this.uiConfigSetup();
                } else {
                    let params1 = {
                        "supplier":     this.domain.currentSupplierNumber,
                        "siteCode":     this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() : null,
                        "businessUnit": this.domain.supplierBusinessUnit
                    };
                    this.loadCustomElementsData(params1, true);
                }
                // this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.ratingSummary.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.ratingGoals.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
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
        let ratingSummary = this.getViewWithoutDataSources(this.ratingSummary);
        let ratingGoals = this.getViewWithoutDataSources(this.ratingGoals);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = { "criticalView": criticalView, "ratingSummary": ratingSummary, "ratingGoals": ratingGoals, "adminDrawerView": adminDrawerView };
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

    enableDisableField () {
        // Do nothing for this screen
    }

    drawAsterisks () {
        // Do nothing for this screen
    }

    loadSMCurrentRatingData() {
        this.loadUILayout();
        if (this.suppliermasterSelectedRow) {
            this.loadCurrentRatings();
        }
    }

    loadCurrentRatings() {
        $log.info("loadCurrentRatings: " + this.suppliermasterSelectedRow.activateSupplierBySiteCode);
        let params = {
            "loginId":                  this.userData.loginId,
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() : null,
            "businessUnit":             this.domain.supplierBusinessUnit,
            "masterBusinessUnit":       this.userData.masterBusinessUnit,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
        };
        // TODO this is not the correct manageSupplierBySiteCode. Should come from supplierBusinessUnit, not user
        this.currentRating = {};
        this.smCurrentRatingService.getCurrentRating(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message.indexOf("exception") >= 0) {
                        this.warningMessage = data.message;
                    } else {
                        this.warningMessage = this.vari[0][data.message];
                    }
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    angular.element("#warningMess").modal("show");
                } else {
                    this.currentRating = data;
                    this.loadUILayout();
                    // this.assignViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals);
                    this.loadGVendor();
                }
            });
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.smCurrentRatingViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    loadGVendor() {
        let gVendorRequestDto = {
            "vnumber":      this.domain.currentSupplierNumber,
            "businessUnit": this.domain.supplierBusinessUnit
        };
        this.dataService.getGVendor(gVendorRequestDto)
            .then(data => {
                //this.orignalSmRecord = {};
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.orignalSmRecord = angular.copy(data.data);
                    this.assignViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals);
                }
            });
    }

    cancelClick() {
        this.loadCurrentRatings();
        this.domain.dataEdited = false;
    }

    saveData() {
        let smRecordParms = {
            "supplierType":             this.orignalSmRecord.supplierType,
            "srCategory":               this.orignalSmRecord.srCategory,
            "vnumber":                  this.orignalSmRecord.vnumber,
            "vname":                    this.orignalSmRecord.vname,
            "vstatus":                  this.orignalSmRecord.vstatus,
            "mrp_Status":               this.orignalSmRecord.mrp_Status,
            "parentVNumber":            this.orignalSmRecord.parentVNumber,
            "poYrToDateAmt":            this.orignalSmRecord.poYrToDateAmt,
            "prevsYrPoTotalAmt":        this.orignalSmRecord.prevsYrPoTotalAmt,
            "subtierType":              this.orignalSmRecord.subtierType,
            "appliesToFracas":          this.orignalSmRecord.appliesToFracas,
            "toolMfgOnly":              this.orignalSmRecord.toolMfgOnly,
            "isSmUpdating":             "T",
            "isSmCreating":             "F",
            "isCommentsRevised":        "F",
            "supplierMtsn":             this.orignalSmRecord.supplierMtsn ? this.orignalSmRecord.supplierMtsn : 0,
            "attachmentGrp":            this.orignalSmRecord.attachmentGrp ? this.orignalSmRecord.attachmentGrp : 0,
            "vtype":                    this.orignalSmRecord.vtype,
            "pymntYrToDateAmt":         this.orignalSmRecord.paymentYearToDate,
            "businessUnit":             this.orignalSmRecord.businessUnit,
            "fromHost":                 this.orignalSmRecord.fromHost,
            "rstatus":                  this.orignalSmRecord.rstatus,
            "supplierStatus":           this.orignalSmRecord.supplierStatus,
            "comments":                 this.orignalSmRecord.comments,
            "vpercentGoal":             this.orignalSmRecord.vpercentGoal,
            "vnumberGoal":              this.orignalSmRecord.vnumberGoal,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false,
            "defaultSiteCode":          this.userData.businessUnitObj.defaultSiteCode
        };

        this.smCurrentRatingService.saveSmGeneral(smRecordParms)
            .then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    let params1 = {
                        "supplier": this.domain.currentSupplierNumber,
                        "siteCode": this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() : null,
                    };
                    this.saveCustomElementsData(params1, true).then(() => {
                        this.loadCurrentRatings();
                        this.domain.dataEdited = false;
                        // this.assignViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals);
                        // this.getSrSetupRecord(this.smRecord).then(data => {
                        //     this.domain.setSrSetup(data);
                        // this.loadUILayout();
                        // });
                    });
                }
            });
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSrCategoryUiConfig);
    }

    updateSrCategoryUiConfig(scope) {
        let self = scope;
        self.supplierCategoryDomain.dataModified();
        self.supplierCategoryDomain.setOriginalSrCategorySpecificData(self.supplierCategoryDomain.srCategorySpecificData);
    }

    setTypeCodes() {
        // let self = this;
        // if (self.lookUpUIElementById) {
        //     self.lookUpUIElementById.supplierType.validationType = self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.vendorTypeValidate;
        // }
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

export default SmCurrentRatingController;
