// LINT_TAG 91C798B1B8AD4E68F4368C5CD60D1FF89CCB455B25A7AEAFF8F4FF5C518C080D
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance, gridGetRowIndexByKey, gridDeleteRow } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openPartGroupFindForm } from '../../common/partGroupFindForm/partGroupFindForm.controller';
import { openMemoTextFindForm } from '../../common/memoTextFindForm/memoTextFindForm.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openCustomerFindForm } from "../../common/customerFindForm/customerFindForm.controller";
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';

class AuditIdentificationController extends AuditProcessController {
    constructor(auditIdentificationService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope, $compile, $timeout, amTypeDomain, messageDialogBoxService, notificationService) {
        super('auditIdentification', dataService, auditprocessdomain, auditIdentificationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.name = 'auditIdentification';
        this.auditParams = $stateParams.auditDTO;
        this.auditamsn = $stateParams.amsn;
        this.stateName = $state.current.name;
        this.showRecordLinkData = false;
        //if redirected from an am-link
        let url = new URL(window.location.href);
        console.log("URLLLLLLLLLLLLLLLLLL: ", url);
        if (url && url.searchParams && url.searchParams.get("amsn"))  {
            let amsn = url.searchParams.get("amsn");
            if (amsn && !this.domain.ignoreUrl) {
                this.auditamsn = amsn;
                this.auditParams = [];
                //need to clear the amsn from URL
                this.domain.ignoreUrl = true;
                this.showRecordLinkData = true;
            }
        } else {
            this.auditamsn = $stateParams.amsn;
        }

        console.log('toStateData--------', this.auditParams);
        this.auditIdentificationData = "";
        this.domain.amRecord = "";
        this.parentScope = $scope.$parent.$parent.vm;
        this.auditIdentificationService = auditIdentificationService;
        this.params = this.domain.getAuditIdentificationParams();
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : $stateParams.stateToReturn;
        this.domain.defaultContacts = [];
        this.processCodeListData = [];
        this.partGroupListData = [];
        this.commodityCodeListData = [];
        this.partNumberListData = [];
        this.isRecordLocked = false;
        this.$scope = $scope;
        this.$compile = $compile;
        this.$state = $state;
        this.isFromPreview = false;
        this.isFromInitiate = false;

        this.openCommodityFindForm = openCommodityFindForm;
        this.assignVariables();
        this.isFromAmUIConfig = false;
        if (this.$state.current.name.includes('amtypeuiconfig')) {
            //this.domain.clear();
            this.isFromAmUIConfig = true;
            this.domain.isFromUIConfiguration = true;
            this.amTypeDomain = amTypeDomain;
            this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
            this.domain.setAuditIdentificationParams(this.amTypeDomain.currentSelectedRecord);
            this.auditIdentificationData = this.amTypeDomain.currentSelectedRecord;
            this.setIsStatusViewOnly(true);
            this.loadUILayout(this.domain.getAmType().auditTypeCode, this.domain.getAmType().typeRev);
            this.setLanguageFromUiConfiguration();
        } else {
            this.commCodeTabVisible = false;
            this.partGroupTabVisible = false;
            this.partNumTabVisible = false;
            this.procCodeTabVisible = false;
        }

        //Check if fromState is Ui configuration state, if it is, load data without data
        if (this.auditParams) {
            this.domain.setAuditIdentificationParams(this.auditParams);
        }
        if (this.domain.getAuditIdentificationParams().auditTypeCode) {
            this.loadUILayout(this.domain.getAuditIdentificationParams().auditTypeCode, this.domain.getAuditIdentificationParams().auditTypeRev);
        }
        let self = this;
        if (this.vari) {
            this.activate(self);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.activate(self);
            });
        }
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(self);
        this.loadAndPopulateCodesInDomain();
        $scope.$on('tip:logout', (event) => {
            $log.info("auditident tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        $scope.$on('AM_RECORD_CHANGED', function(event, arg) {
            self.dataChanged = false;
            self.params = self.domain.getSelectedListRow();
            self.auditParams = self.domain.getSelectedListRow();
            self.assignVariables();
            self.activate(self);
            self.clearRecordChanged();
        });

        $scope.$on('AM_RELOAD', function(event, arg) {
            self.dataChanged = false;
            self.params = self.domain.getSelectedListRow();
            self.auditParams = self.domain.getSelectedListRow();
            self.activate(self);
        });

        $scope.$on('AM_RECORD_SAVE', function(event, arg) {
            self.clickSaveIdentification();
        });

        $scope.$on('AM_INITIATE', () => {
            self.isFromInitiate = true;
            self.openAuditSetParameters();
        });

        $scope.$on('AM_PREVIEW', () => {
            self.openAuditSetParameters(true);
        });

        $scope.$on('AM_REASSIGN', () => {
            self.reassignAmPrompt();
        });

        $scope.$on('SAVE_CONFIGURATION', () => {
            self.domain.setAmType(self.amTypeDomain.currentSelectedRecord);
            self.saveConfiguration();
        });

        $scope.$on('AM_TYPE_RECORD_CHANGED', () =>{
            // self.reflectChangesInAmTypeRecord();
        });

        $scope.$on('AM_TYPE_RECORD_CHANGED_CHILD', () =>{
            self.$state.go( this.stateName, {}, { "reload": this.stateName } );
        });

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("auditIdentificationParentId", displayAdminPane);

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordChanged) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        $scope.$on('ESCAPE_PRESSED_MODAL_CLOSED', () => {
            if (self.isFromPreview || self.isFromInitiate) {
                self.cancelSetAuditParameters(self.isFromPreview);
            }
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        $scope.$on('AM_SHOW_HISTORY_CHANGED', () =>{
            self.reflectChangesInAmTypeRecord();
        });
    }

    reflectChangesInAmTypeRecord() {
        this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
        this.domain.setAuditIdentificationParams(this.amTypeDomain.currentSelectedRecord);
        this.setIsStatusViewOnly(true);
        this.activate(this);
        this.loadUILayout(this.domain.getAmType().auditTypeCode, this.domain.getAmType().typeRev);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "amTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    assignVariables() {
        this.fromAssignedTo = false;
        this.fromToBeAudited = true;
        this.domain.isAuditReadOnly = true;
        if (this.userData.menuAccessMap.AMfrmAMAudit384) {
            if (this.userData.menuAccessMap.AMfrmAMAudit384.accessType == "E") {
                this.domain.isAuditReadOnly = false;
            }
        }
        this.isAmSchedulingDisabled = true;
    }

    activate(self) {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        //Do not load data if fromState is UI config
        if (this.auditParams && this.showRecordLinkData == false) {
            this.loadAuditIdentificationData(this.auditParams);
            this.domain.setAuditIdentificationParams(this.auditParams);
        } else if (this.auditamsn) {
            let params = {
                "amSn":            this.auditamsn,
                "loginId":         this.userData.loginId,
                "businessUnit":    this.userData.businessUnit,
                "isAuditReadOnly": true,
            };
            this.loadAuditIdentificationDataFromAmsn(params);
        } else {
            this.loadAuditIdentificationData(this.domain.getAuditIdentificationParams());
        }
        this.setProcessCodeListGridAndData(self.vari);
        this.setCommodityCodeListGridAndData(self.vari);
        this.setPartGroupListGridAndData(self.vari);
        this.setPartNumberListGridAndData(self.vari);
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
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
                // if (event) {
                //     //Need to show warning when user wants to navigate to different screen without creating a CA
                //     if (!this.domain.isFromUIConfiguration && this.dataChanged) {
                //         this.goingToStateWithoutSaving = super.getGoingToState();
                //         event.preventDefault();
                //         doLogout = false;
                //         this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                //         angular.element('#warnOnUnSavedData').modal('show');
                //         break;
                //     }
                // }
                if (this.domain.recordChanged) {
                    event.preventDefault();
                    break;
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                this.unlockAudit();
                this.domain.stateToReturn = null;
                this.domain.lockedByOther = false;
                this.notificationService.unsubscribe("AM" + this.amsn + this.userData.businessUnit, this);
                doLogout = false;
                break;
            case "tip:download":
                if (this.standardAuditObjectiveAttachSettings.viewingDoc) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockAudit(true);
                this.notificationService.unsubscribe("AM" + this.amsn + this.userData.businessUnit, this);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    initAttachmentBars() {
        this.standardAuditObjectiveAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.standardAuditObjectiveAttachSettings.isViewOnly = false;
        this.setupAttachBars(this.standardAuditObjectiveAttachSettings);
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#auditIdentificationParentId .tipitem',
            "ui-floating": true,
            "helper":      'clone',
            "stop":        (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
                // console.log('After: ' + logEntry);
                this.updateAmType(this);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                super.checkValidationType(this.adminDrawerView, this.receiving, this.updateAmType, this);
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#auditIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
                //  console.log('After: ' + logEntry);
                this.updateAmType(this);
            }
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#auditIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
                //  console.log('After: ' + logEntry);
                this.updateAmType(this);
            }
        };
        //Disable drag and drop when user not webAdmin
        if (!this.userData.isWebAdmin || !this.domain.isFromUIConfiguration || (this.amTypeDomain && this.amTypeDomain.isScreenReadOnly)) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
        }
    }
    /** loadUILayout will attempt to load any custom layout from the server and apply it to the 3 ui areas.  If no result is found on the server then
     * the layout is set to the default layout.
     */
    loadUILayout(auditType, revision) {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     auditType,
                "typeRev":      revision,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.standardView, this.adminDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView = this.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + auditType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                let combinedArrayOfAllSection = [ this.criticalView, this.standardView, this.adminDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.lookUpUIElementById["supplier"].elementType = this.userData.restrictSupplier ? "dropdown" : "searchableinput"; //for Supplier
                this.assingViewDataSources(this.criticalView, this.standardView, this.adminDrawerView);
                this.applyMenuItemAccess();
                this.enableDisableFields();

                if (!this.canEditThisRecord(this.auditIdentificationData.amRecord)) {
                    this.setScreenViewOnly();
                }

                if (this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.amsn > 0) {
                    // Need this for buttons as well as screen read only status...
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.auditIdentificationData.amRecord.amsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessAm').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessAm').modal('show');
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.auditIdentificationData.amRecord);
                            }
                        }
                    });
                }
                this.drawAsterisks();
                if (this.$state.current.name.includes('amtypeuiconfig')) {
                    this.enableDisableTypeFields();
                }
                this.loadCustomElementsData();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                //Updating datasource may fire on change event
                self = this;
                setTimeout(function () {
                    self.dataChanged = false;
                }, 250);
            });
        });
    }

    updateViews() {
        this.updateLocationList();
        this.updateFactoryCodeList();
        this.updateFracasIdentifierList();
        this.populateSiteCodes();
        this.assingViewDataSources(this.criticalView, this.standardView, this.adminDrawerView);
        this.updateIsAmSchedulingDisabled();
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    updateIsAmSchedulingDisabled () {
        this.isAmSchedulingDisabled = true;
        if ( this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == 'T' && (this.domain.isAuditReadOnly == false) && this.auditIdentificationData.amRecord.auditStatus == "W" ) {
            this.isAmSchedulingDisabled = false;
        }
    }

    updateLocationList() {
        this.auditIdentificationData.amRecord.locationCodeList = this.domain.locationCodes;
        this.auditIdentificationData.amRecord.locationCodeList.sort();
    }

    updateFactoryCodeList() {
        this.auditIdentificationData.amRecord.factoryCodeList = this.domain.factoryCodes;
    }

    updateFracasIdentifierList() {
        this.auditIdentificationData.amRecord.fracasIdentifierList = this.domain.fracasIdentifierList;
        this.auditIdentificationData.amRecord.locationCodeList.sort();
    }

    populateSiteCodes() {
        this.auditIdentificationData.amRecord.supplierList = [];
        if (this.userData.suppliers) {
            for (var i = 0; i < this.userData.suppliers.length; i++) {
                this.auditIdentificationData.amRecord.supplierList.push(this.userData.suppliers[i]);
            }
        }

        this.updateSiteCode();
    }

    onSupplierChange() {
        this.updateSiteCode();
        this.dataUpdated();
    }

    updateSiteCode() {
        if (!this.domain.isAuditReadOnly) {
            if (!this.isFromPreview && !this.isFromInitiate) {
                this.markRecordChanged();
            }
            if (this.userData.restrictSupplier && this.isNullOrEmptyZeroAsNotNull(this.auditIdentificationData.amRecord.siteCode)) {
                this.auditIdentificationData.amRecord.siteCodeList = [];
                let supplier = this.auditIdentificationData.amRecord.supplier;
                for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                    this.auditIdentificationData.amRecord.siteCodeList.push(this.userData.supplierSiteCodeMap[supplier][i]);
                }
                this.auditIdentificationData.amRecord.siteCode = this.auditIdentificationData.amRecord.siteCodeList[0];
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
            if (this.auditIdentificationData.amRecord.siteCodeList) {
                this.auditIdentificationData.amRecord.siteCodeList.sort();
            }
        }
    }

    validateSupplierAndGetSiteCodes() {
        // Somehow siteCode was getting cleared on this server request
        let siteCode = this.auditIdentificationData.amRecord.siteCode;
        // Handle Supplier validation and site code population for preview and nonpreview state
        let supplier = "";
        let shouldVerifySupplier = false;
        if (!this.isFromPreview && !this.isFromInitiate && lodash.get(this, "auditIdentificationData.amRecord.supplier", null)) {
            shouldVerifySupplier = true;
            supplier = this.auditIdentificationData.amRecord.supplier;
        } else if ((this.isFromPreview || this.isFromInitiate) && lodash.get(this, "setParams.supplier", null)) {
            shouldVerifySupplier = true;
            supplier = this.setParams.supplier;
        }

        if (shouldVerifySupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     supplier
            };
            this.auditIdentificationService.validateSupplier(params).then(data=>{
                let currentSiteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (!this.isFromPreview && !this.isFromInitiate) {
                    this.auditIdentificationData.amRecord.siteCodeList = currentSiteCodeList;
                    this.auditIdentificationData.amRecord.vname = data.supplierName;
                    // Assign back previous site code
                    this.auditIdentificationData.amRecord.siteCode = siteCode;
                } else {
                    this.previewSiteCodeList = currentSiteCodeList;
                    this.setParams.siteCode = "";
                }
            });
        } else if (this.isFromPreview || this.isFromInitiate) {
            this.previewSiteCodeList = [];
            this.setParams.siteCode = "";
        } else {
            this.auditIdentificationData.amRecord.siteCodeList = [];
            if (!this.isNullOrEmptyString(siteCode)) {
                this.auditIdentificationData.amRecord.siteCodeList.push(siteCode);
            } else {
                this.auditIdentificationData.amRecord.siteCode = "";
            }
            this.auditIdentificationData.amRecord.vname = "";
        }
    }

    assingViewDataSources(criticalView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView);
        this.assignUILayoutDataSources(adminDrawerView);
    }
    /** saveUILayout takes the current audit type and saves the 3 ui views to the server. */
    saveUILayout(auditType, auditTypeRev) {
        //remove dataSource so the object is not saved in the json string in the database.
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        //Create the layout object for persistence.
        let uiLayout = { "criticalView": criticalView, "standardView": standardView, "adminDrawerView": adminDrawerView };
        //Convert layout object to a string.
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     auditType,
            "typeRev":      auditTypeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.data.message;
                angular.element('#warningMessAm').modal('show');
            }
        });
    }

    saveConfiguration() {
        //Get auditType eigther from audit record or domain
        // this.updateSaveAmType().then(success =>{
        //     if (success) {
        //         let auditType = this.auditIdentificationData.amRecord ? this.auditIdentificationData.amRecord.auditType : this.domain.getAuditIdentificationParams().auditTypeCode;
        //         let auditTypeRev = this.auditIdentificationData.auditTypeRev ? this.auditIdentificationData.amRecord.auditTypeRev : (this.domain.getAuditIdentificationParams().auditTypeRev ? this.domain.getAuditIdentificationParams().auditTypeRev : this.domain.getAuditIdentificationParams().typeRev) ;
        this.updateRecordsToElementsRelation();
        let auditType = this.domain.getAmType();
        this.saveUILayout(auditType.auditTypeCode, auditType.typeRev);
        //     }
        // });
    }

    setFieldReadOnlyStatus() {
        return !(this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T");
    }

    defaultUiFields() {
        this.adminDrawerView = [
            {
                "id":                      "approvedBy",
                "elementType":             "input",
                "displayLabelID":          "APPROVED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "whoApproved",
                "isDrilldown":             true,
                "drilldownClickEventName": 'drilldownApprovedBy',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "APPROVED_BY"
            },
            {
                "id":                      "assignedToName",
                "elementType":             "input",
                "displayLabelID":          "ASSIGNED_TO_NAME",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "assignedToName",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ASSIGNED_TO"
            },
            {
                "id":                      "auditApproved",
                "elementType":             "checkbox",
                "displayLabelID":          "AUDIT_APPROVED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "auditApproved",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               1,
                "helpdoc_key":             "AUDIT_APPROVED"
            },
            {
                "id":                      "auditPerformedBy",
                "elementType":             "input",
                "displayLabelID":          "AUDIT_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "auditPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": 'drilldownAuditPerformedBy',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "PERFORMED_BY"
            },
            {
                "id":                      "auditPerformedByName",
                "elementType":             "input",
                "displayLabelID":          "AUDIT_PERFORMED_BY_NAME",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "auditPerformedByName",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NAME"
            },
            {
                "id":                      "completedByName",
                "elementType":             "input",
                "displayLabelID":          "COMPLETED_BY_NAME",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "completedByName",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NAME"
            },
            {
                "id":                      "completedBy",
                "elementType":             "input",
                "displayLabelID":          "COMPLETED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "inspBy",
                "isDrilldown":             true,
                "drilldownClickEventName": 'drilldownCompletedBy',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "COMPLETED_BY"
            },
            {
                "id":                      "customerName",
                "elementType":             "input",
                "displayLabelID":          "CUSTOMER_NAME",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "customerName",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTOMER_NAME"
            },
            {
                "id":                      "dateApproved",
                "elementType":             "input",
                "displayLabelID":          "DATE_APPROVED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "dateApproved",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_APPROVED"
            },
            {
                "id":                      "passFail",
                "elementType":             "input",
                "displayLabelID":          "PASS_OR_FAIL",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "passFail",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               1,
                "helpdoc_key":             "PASS_OR_FAIL_CODE"
            },
            {
                "id":                      "scheduleComments",
                "elementType":             "textarea",
                "displayLabelID":          "SCHEDULE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "scheduleComments",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "auditTypeRev",
                "elementType":             "input",
                "displayLabelID":          "TYPE_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "auditTypeRev",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISION"
            },
            {
                "id":                      "projectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "bindValue":               "projectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            }
        ];
        this.criticalView = [
            {
                "id":                      "summary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "AUDIT_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "summary",
                "isRequired":              false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isSummaryElement":        true,
                "helpdoc_key":             "SUMMARY",
                "maxlength":               255
            },
            {
                "id":                      "objCommentText",
                "elementType":             "attachmentbarWithTextareaAndButton",
                "displayLabelID":          "STANDARD_AUDIT_OBJECTIVE", //"Standard Audit Objective",
                "displayButtonID":         "INSERT",
                "ngClickEventName":        "insertMemoText",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSourceName":          "auditIdentificationData",
                "bindValue":               "objCommentText",
                "ngChangeEventName":       "updatedObjComment",
                "attachmentSettingsName":  "standardAuditObjectiveAttachSettings",
                "attachmentSaveEventName": "saveObjectiveAttachments",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "Standard_Audit_Objective"
            },
            {
                "id":                      "vname",
                "elementType":             "input",
                "displayLabelID":          "SUPPLIER_NAME", //Supplier Name",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "vname",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NAME"
            },
            {
                "id":                      "supplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "bindValue":               "supplier",
                "dropdownselection":       "supplierList",
                "ngChangeEventName":       "onSupplierChange",
                "ngClickEventName":        "openAmSupplierFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEventName": "supplierDrillDownOpen",
                "maxlength":               30,
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSourceName":          "auditIdentificationData.amRecord",
                "bindValue":               "siteCode",
                "ngChangeEventName":       "dataUpdated",
                "dropdownselection":       "siteCodeList",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": true,
                "maxlength":               15,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "scheduledDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_AUDIT_DUE",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus() || !this.domain.getAmPwadmin() || this.domain.getAmPwadmin().alwCreateSchedAudit != 'T',
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "scheduledDate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_AUDIT_DUE",
                "max":                     "9999-12-31"
            },
            {
                "id":                      "toBeAudited",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "TO_BE_AUDITED",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSourceName":          "auditIdentificationData.amRecord",
                "bindValue":               "toBeAudited",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "openToBeAuditedFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "TO_BE_AUDITED"
            },
            {
                "id":                      "dateCompleted",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_COMPLETED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "dateCompleted",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_COMPLETED"
            },
            {
                "id":                      "assignedTo",
                "elementType":             "mixedcasesearchableinputnouserentry",
                "displayLabelID":          "ASSIGNED_TO",
                "isVisible":               true,
                "isLookupReadOnly":        this.setFieldReadOnlyStatus(),
                "dataSourceName":          "auditIdentificationData.amRecord",
                "bindValue":               "assignedTo",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "openAssignedToFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "ASSIGNED_TO"
            }
        ];
        this.standardView = [
            {
                "id":                      "location",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "dropdownselection":       "locationCodeList",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "location",
                "ngClickEventName":        "openLocationFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               60,
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "factoryCode",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSourceName":          "auditIdentificationData.amRecord",
                "dropdownselection":       "factoryCodeList",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "factoryCode",
                "ngClickEventName":        "openAmFactoryFindForm",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               10,
                "helpdoc_key":             "FACTORY_CODE"
            },
            {
                "id":                      "programCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSourceName":          "auditIdentificationData.amRecord",
                "bindValue":               "programCode",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "programFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               20,
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "dateStarted",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_STARTED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "dateStarted",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_STARTED"
            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "startedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": 'drilldownStartedBy',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "STARTED_BY"
            },
            {
                "id":                      "project",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "bindValue":               "project",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "projectFindForm",
                "ngBlurEventName":         "lookUpProject",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               50,
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "fracasIdentifier",
                "elementType":             "dropdown",
                "displayLabelID":          "FRACAS_IDENTIFIER",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSourceName":          "auditIdentificationData.amRecord",
                "dropdownselection":       "fracasIdentifierList",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "fracasIdentifier",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               15,
                "helpdoc_key":             "FRACAS_IDENTIFIER"
            },
            {
                "id":                      "revision",
                "elementType":             "input",
                "displayLabelID":          "REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "revision",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               9,
                "helpdoc_key":             "REVISION"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "whoModified",
                "drilldownClickEventName": 'drilldownRevisedBy',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "dateModified",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus() || this.userData.restrictCustomer,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "customerNumber",
                "ngClickEventName":        "openCustomerFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               30,
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                      "auditStatus",
                "elementType":             "input",
                "displayLabelID":          "AUDIT_STATUS",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "auditStatus",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               1,
                "helpdoc_key":             "AUDIT_STATUS"
            },
            {
                "id":                      "auditType",
                "elementType":             "input",
                "displayLabelID":          "AUDIT_TYPE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "auditType",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               10,
                "helpdoc_key":             "AUDIT_TYPE"
            },
            {
                "id":                      "businessUnit",
                "elementType":             "input",
                "displayLabelID":          "BUSINESS_UNIT",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "businessUnit",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               3,
                "helpdoc_key":             "BUSINESS_UNIT"
            },
            {
                "id":                      "amsn",
                "elementType":             "input",
                "displayLabelID":          "SEQUENCE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "auditIdentificationData.amRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "amsn",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"
            },
        ];
        if (!this.userData.isWebAdmin || !this.domain.isFromUIConfiguration || (this.amTypeDomain && this.amTypeDomain.isScreenReadOnly)) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.criticalView);
            this.disableValidationIcons(this.standardView);
        }

        if (this.isFromAmUIConfig && this.amTypeDomain) {
            [ ...this.adminDrawerView,
                ...this.criticalView,
                ...this.standardView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "amTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadAuditIdentificationData(auditParams) {
        this.domain.isAuditReadOnly = ((auditParams && auditParams.isAuditViewOnly) ? true : this.domain.isAuditReadOnly);
        let request = {
            "amSn":          auditParams.amsn,
            "auditTypeRev":  auditParams.auditTypeRev,
            "loginId":       this.userData.loginId,
            "businessUnit":  auditParams.businessUnit,
            "auditTypeCode": auditParams.auditType,
            "lockRecord":    !this.domain.isAuditReadOnly
        };
        var self = this;
        if (request.amSn && request.loginId && request.businessUnit) {
            this.auditIdentificationService.getAuditIdentificationData(request)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        self.warningMessage = self.getVariMessage(data.message);
                        angular.element('#warningMessAm').modal('show');
                    } else if (data.message && data.messageType == 'INFO') {
                        self.warningMessage = self.getVariMessage(data.message);
                        angular.element('#warningMessAm').modal('show');
                        /*Make read only screen when record is locked*/
                        self.isAmSchedulingDisabled = true;
                        self.isRecordLocked = true;
                        self.bindDataToScreen(data);
                    } else {
                        self.bindDataToScreen(data);
                        self.updateIsAmSchedulingDisabled();
                    }
                });
        } else if ((!auditParams.amsn || auditParams.amsn == 0) && auditParams.auditType) {
            let auditType = this.domain.getAmType();
            let data = {
                "amAuditToCommCodeTabDTO": [],
                "amAuditToPartNumTabDTO":  [],
                "amAuditToPgrpTabDTO":     [],
                "amAuditToProcTabDTO":     [],
                "amRecord":                {
                    "auditType":      auditType.auditTypeCode,
                    "auditTypeRev":   auditType.typeRev,
                    "auditStatus":    "W",
                    "businessUnit":   this.userData.businessUnit,
                    "supplier":       this.userData.restrictSupplier,
                    "siteCode":       this.userData.restrictedSupplierSite,
                    "customerNumber": this.userData.restrictCustomer ? this.userData.restrictCustomer : null
                },
                "objCommentText": "",
                /*"commCodeTabVisible":  (('T' == auditType.showTabCommCode) ? true : false),
                "partGroupTabVisible": (('T' == auditType.showTabPartGroup) ? true : false),
                "partNumTabVisible":   (('T' == auditType.showTabPartNumber) ? true : false),
                "procCodeTabVisible":  (('T' == auditType.showTabProcessCode) ? true : false)*/
            };

            this.bindDataToScreen(data, true);
            if (auditParams.isNew) {
                this.dataUpdated();
            }
        }
    }

    dataModified() {
        this.dataUpdated();
    }

    dataUpdated() {
        if (!this.domain.isAuditReadOnly) {
            this.dataChanged = true;
            this.markRecordChanged();
            //Lock the record
            if (this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.amsn && this.domain.lockedSn != this.auditIdentificationData.amRecord.amsn) {
                super.lockAudit(this.auditIdentificationData.amRecord.amsn);
            }
        }
    }

    changeState() {
        this.dataChanged = false;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            this.$state.go(this.goingToStateWithoutSaving, {});
        }
    }

    loadAuditIdentificationDataFromAmsn(auditParams) {
        this.domain.isAuditReadOnly = true;
        var self = this;
        this.isAmSchedulingDisabled = true;
        this.auditIdentificationService.getAuditIdentificationData(auditParams)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message && data.messageType == 'ERROR') {
                    if (data.message == 'AM_DOC_CAN_NOT_BE_VIEWED') {
                        self.warningMessage = self.getVariMessage(data.message);
                        self.messageDialogBoxService.show(self.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( ()=> {
                            self.$state.go('error', { "data": self.warningMessage });
                        });
                    } else {
                        self.$state.go('error', { "data": data.message });
                    }
                } else {
                    self.domain.auditResults = [];
                    self.domain.currentGridResults = [];
                    self.domain.amType = [];
                    self.domain.currentAuditRecordIndex = [];
                    self.amRecord = data.amRecord;
                    self.amRecord.isAuditReadOnly = true;
                    self.amRecord.isAuditViewOnly = true;
                    self.domain.selectedListRow = self.amRecord;
                    self.domain.setAuditIdentificationParams(self.amRecord);
                    super.setHeaderInfo(data.amRecord, self.parentScope);
                    let passData = data;
                    passData.amRecord.isAuditViewOnly = true;
                    self.bindDataToScreen(passData);
                }
            });
    }

    checkSummaryLength() {
        if (this.auditIdentificationData.amRecord.summary && this.auditIdentificationData.amRecord.summary.length > 255) {
            let characterLimit = '255';
            let warningMessage = this.vari[0].FIELD_EXCEEDS_CHARACTER_LIMIT.replace('%1%', this.vari[0].AUDIT_SUMMARY).replace('%2%', characterLimit);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                $( '#' + this.criticalView[0].id ).focus();
            });
            return false;
        } else {
            return true;
        }
    }

    /** bindDataToScreen binds the audit information to the UI: Fields, grids and the Audit Objective attachment bar. */
    bindDataToScreen(data, dontClearDataChanged) {
        this.assignDataToElements(data, dontClearDataChanged);
        this.loadAndPopulateCodesInDomain();
        this.loadUILayout(data.amRecord.auditType, data.amRecord.auditTypeRev);
        this.updateViews();
        this.clearRecordChanged();
        super.setHeaderInfo(data.amRecord, this.parentScope);
    }

    assignDataToElements(data, dontClearDataChanged) {
        data.amRecord.scheduledDate = data.amRecord.scheduledDate ? ((typeof data.amRecord.scheduledDate) == "string" ? this.frmtDateToDate(data.amRecord.scheduledDate) : this.dateToFrmtDate(data.amRecord.scheduledDate)) : data.amRecord.scheduledDate;
        data.amRecord.dateApproved = data.amRecord.dateApproved ? ((typeof data.amRecord.dateApproved) == "string" ? this.frmtDateToDate(data.amRecord.dateApproved) : this.dateToFrmtDate(data.amRecord.dateApproved)) : data.amRecord.dateApproved;
        data.amRecord.dateCompleted = data.amRecord.dateCompleted ? ((typeof data.amRecord.dateCompleted) == "string" ? this.frmtDateToDate(data.amRecord.dateCompleted) : this.dateToFrmtDate(data.amRecord.dateCompleted)) : data.amRecord.dateCompleted;
        data.amRecord.dateStarted = data.amRecord.dateStarted ? ((typeof data.amRecord.dateStarted) == "string" ? this.frmtDateToDate(data.amRecord.dateStarted) : this.dateToFrmtDate(data.amRecord.dateStarted)) : data.amRecord.dateStarted;
        data.amRecord.dateModified = data.amRecord.dateModified ? ((typeof data.amRecord.dateModified) == "string" ? this.frmtDateToDate(data.amRecord.dateModified) : this.dateToFrmtDate(data.amRecord.dateModified)) : data.amRecord.dateModified;

        this.auditIdentificationData = data;
        this.domain.amRecord = data.amRecord;
        this.amTypeData = data.amType ? data.amType : this.domain.getAmType();
        if (!this.objectIsEmpty(this.amTypeData)) {
            this.domain.setAmType(this.amTypeData);
        }

        this.commCodeTabVisible = (('T' == this.amTypeData.showTabCommCode) ? true : false);
        this.partGroupTabVisible = (('T' == this.amTypeData.showTabPartGroup) ? true : false);
        this.partNumTabVisible =  (('T' == this.amTypeData.showTabPartNumber) ? true : false);
        this.procCodeTabVisible = (('T' == this.amTypeData.showTabProcessCode) ? true : false);

        this.amRecord = data.amRecord;
        this.amsn = data.amRecord.amsn;
        this.processCodeListData = this.auditIdentificationData.amAuditToProcTabDTO;
        this.partGroupListData = this.auditIdentificationData.amAuditToPgrpTabDTO;
        this.commodityCodeListData = this.auditIdentificationData.amAuditToCommCodeTabDTO;
        this.partNumberListData = this.auditIdentificationData.amAuditToPartNumTabDTO;
        this.standardAuditObjectiveAttachSettings.attachmentGrp = this.auditIdentificationData.amRecord.attachmentGrp2;
        this.auditIdentificationData.amRecord.isTextRevised = "F";
        this.auditIdentificationData.amRecord.isObjCommentModified = "F";
        this.auditIdentificationData.amRecord.whoModified = this.auditIdentificationData.amRecord.whoModified ? this.auditIdentificationData.amRecord.whoModified : this.userData.loginId;
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }
        //Updating datasource may fire on change event
        self = this;
        setTimeout(function() {
            if (!dontClearDataChanged) {
                self.dataChanged = false;
                self.clearRecordChanged();
            }
        }, 250);
    }

    setProcessCodeListGridAndData(vari) {
        this.gridContainerForProcessCodeList = this.enums.AUDIT_PROCESS_CODE_GRID_CONTAINER;
        this.processCodeListGenericName = this.enums.AUDIT_PROCESS_CODE_GRID_GENERIC_NAME;
        this.gridConfigForProcessCodeList = new GridController().getGridDefaultConfig();
        this.gridConfigForProcessCodeList.selection = { "mode": "multiple" };
        this.gridConfigForProcessCodeList.columns = this.auditIdentificationService.getProcessCodeListGridColumns(vari[0], this.$scope, this.$compile);
        this.gridConfigForProcessCodeList.stateStoring = initGridStateStoring(this, this.gridContainerForProcessCodeList, this.processCodeListGenericName);
        this.gridConfigForProcessCodeList.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.gridContainerForProcessCodeList, this.processCodeListGenericName, this.gridConfigList, this.vari[0]);
    }

    setCommodityCodeListGridAndData(vari) {
        this.gridContainerForCommodityCodeList = this.enums.AUDIT_COMMODITY_CODE_GRID_CONTAINER;
        this.commodityCodeListGenericName = this.enums.AUDIT_COMMODITY_CODE_GRID_GENERIC_NAME;
        this.gridConfigForCommodityCodeList = new GridController().getGridDefaultConfig();
        this.gridConfigForCommodityCodeList.selection = { "mode": "multiple" };
        this.gridConfigForCommodityCodeList.columns = this.auditIdentificationService.getCommodityCodeListGridColumns(vari[0], this.$scope, this.$compile);
        this.gridConfigForCommodityCodeList.stateStoring = initGridStateStoring(this, this.gridContainerForCommodityCodeList, this.commodityCodeListGenericName);
        this.gridConfigForCommodityCodeList.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.gridContainerForCommodityCodeList, this.commodityCodeListGenericName, this.gridConfigList, this.vari[0]);
    }

    setPartGroupListGridAndData(vari) {
        this.gridContainerForPartGroupList = this.enums.AUDIT_PART_GROUP_GRID_CONTAINER;
        this.partGroupListGenericName = this.enums.AUDIT_PART_GROUP_GRID_GENERIC_NAME;
        this.gridConfigForPartGroupList = new GridController().getGridDefaultConfig();
        this.gridConfigForPartGroupList.selection = { "mode": "multiple" };
        this.gridConfigForPartGroupList.columns = this.auditIdentificationService.getPartGroupListGridColumns(vari[0], this.$scope, this.$compile);
        this.gridConfigForPartGroupList.stateStoring = initGridStateStoring(this, this.gridContainerForPartGroupList, this.partGroupListGenericName);
        this.gridConfigForPartGroupList.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.gridContainerForPartGroupList, this.partGroupListGenericName, this.gridConfigList, this.vari[0]);
    }

    setPartNumberListGridAndData(vari) {
        this.gridContainerForPartNumberList = this.enums.AUDIT_PART_NUMBER_GRID_CONTAINER;
        this.partNumberListGenericName = this.enums.AUDIT_PART_NUMBER_GRID_GENERIC_NAME;
        this.gridConfigForPartNumberList = new GridController().getGridDefaultConfig();
        this.gridConfigForPartNumberList.selection = { "mode": "multiple" };
        this.gridConfigForPartNumberList.columns = this.auditIdentificationService.getPartNumberListGridColumns(vari[0], this.$scope, this.$compile);
        this.gridConfigForPartNumberList.stateStoring = initGridStateStoring(this, this.gridContainerForPartNumberList, this.partNumberListGenericName);
        this.gridConfigForPartNumberList.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.gridContainerForPartNumberList, this.partNumberListGenericName, this.gridConfigList, this.vari[0]);
    }

    applyMenuItemAccess() {
        $log.info("applyMenuItemAccess");
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ( this.isRecordLocked || this.domain.isAuditReadOnly
            || ( this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.rstatus == "I")
            || (this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.businessUnit != this.userData.businessUnit)
            || (this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.amsn && this.auditIdentificationData.amRecord.assignedTo != this.userData.loginId && this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwAssignedToEditOnly == 'T'
            && !(this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.auditIdentificationData.amRecord.assignedTo, "AM")))
            || (this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.auditStatus == "C" && (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().editCompletedAudit == 'F') )) {
            this.setScreenViewOnly();
        } else if (!this.userData.restrictSupplier) {
            // this.setScreenEdit
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.domain.isAuditReadOnly = true;
        this.standardAuditObjectiveAttachSettings.isViewOnly = true;
        $("#2").attr('contenteditable', false);
        let combinedArrayOfAllSection = [];
        if ( this.criticalView ) {
            combinedArrayOfAllSection.push(this.criticalView);
        }
        if ( this.standardView ) {
            combinedArrayOfAllSection.push(this.standardView);
        }
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    enableDisableFields() {
        $log.info("enableDisableFields");
        if (this.amTypeData) {
            $("#2").attr('contenteditable', !this.lookUpUIElementById["objCommentText"].isReadOnly);

            if (this.amTypeData.locationValidate == "D") {
                this.lookUpUIElementById["location"].isVisible = false;
            } else {
                this.lookUpUIElementById["location"].isVisible = true;
            }

            if (this.amTypeData.supplierValidate == "D") {
                this.lookUpUIElementById["supplier"].isVisible = false;
                this.lookUpUIElementById["vname"].isVisible = false;
            } else {
                this.lookUpUIElementById["supplier"].isVisible = true;
                this.lookUpUIElementById["vname"].isVisible = true;
            }

            if (this.amTypeData.factoryValidate == "D") {
                this.lookUpUIElementById["factoryCode"].isVisible = false;
            } else {
                this.lookUpUIElementById["factoryCode"].isVisible = true;
            }

            if (this.amTypeData.programValidate == "D") {
                this.lookUpUIElementById["programCode"].isVisible = false;
            } else {
                this.lookUpUIElementById["programCode"].isVisible = true;
            }

            if (this.amTypeData.projectValidate == "D") {
                this.lookUpUIElementById["project"].isVisible = false;
            } else {
                this.lookUpUIElementById["project"].isVisible = true;
            }

            if (this.amTypeData.fracasValidate == "D") {
                this.lookUpUIElementById["fracasIdentifier"].isVisible = false;
            } else {
                this.lookUpUIElementById["fracasIdentifier"].isVisible = true;
            }

            if (this.amTypeData.customerValidate == "D") {
                this.lookUpUIElementById["customerNumber"].isVisible = false;
            } else {
                this.lookUpUIElementById["customerNumber"].isVisible = true;
            }

            if (this.amTypeData.activateScheduleComments == "F") {
                this.lookUpUIElementById["scheduleComments"].isVisible = false;
            } else {
                this.lookUpUIElementById["scheduleComments"].isVisible = true;
            }

            if (!this.domain.isAuditReadOnly) {
                this.lookUpUIElementById["siteCode"].isReadOnly = !(this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T") || this.domain.supplierRestrictionObj.supplierRestricted;
                if (this.amTypeData.lockSiteCode == "T") {
                    this.lookUpUIElementById["siteCode"].isReadOnly = true;
                }

                this.lookUpUIElementById["factoryCode"].isReadOnly = false;
                if (this.amTypeData.lockFactoryFld == "T" || !(this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T")) {
                    this.lookUpUIElementById["factoryCode"].isReadOnly = true;
                }

                this.lookUpUIElementById["project"].isReadOnly = this.domain.supplierRestrictionObj.supplierRestricted;
                if (this.amTypeData.lockProjectFld == "T") {
                    this.lookUpUIElementById["project"].isReadOnly = true;
                }

                this.lookUpUIElementById["dateCompleted"].isReadOnly = false;
                if (this.amTypeData.lockDateCompleted == "T") {
                    this.lookUpUIElementById["dateCompleted"].isReadOnly = true;
                }

                this.lookUpUIElementById["dateStarted"].isReadOnly = true;
                if (this.amTypeData.alwDateInspEdit == "T") {
                    this.lookUpUIElementById["dateStarted"].isReadOnly = false;
                }

                this.lookUpUIElementById["dateCompleted"].isReadOnly = true;
                if (this.amTypeData.alwDateCompleteEdit == "T") {
                    this.lookUpUIElementById["dateCompleted"].isReadOnly = false;
                }
                this.lookUpUIElementById["supplier"].isReadOnly = this.domain.supplierRestrictionObj.supplierRestricted && this.domain.supplierRestrictionObj.supplierRestrictedWithSingleSupplier;
                this.lookUpUIElementById["customerNumber"].isReadOnly = this.domain.supplierRestrictionObj.supplierRestricted;
            }

            if (this.auditIdentificationData.amRecord.auditStatus == "S") {
                this.lookUpUIElementById["supplier"].isReadOnly = true;
                this.lookUpUIElementById["vname"].isReadOnly = true;
                this.lookUpUIElementById["location"].isReadOnly = true;
                this.lookUpUIElementById["project"].isReadOnly = true;
            }
        }
    }

    drawAsterisks() {
        if (this.amTypeData) {
            this.lookUpUIElementById["location"].isRequired = false;
            if (this.amTypeData.locationValidate == "V") {
                this.lookUpUIElementById["location"].isRequired = true;
            }

            this.lookUpUIElementById["supplier"].isRequired = false;
            if (this.amTypeData.supplierValidate == "V") {
                this.lookUpUIElementById["supplier"].isRequired = true;
            }

            this.lookUpUIElementById["factoryCode"].isRequired = false;
            if (this.amTypeData.factoryValidate == "V") {
                this.lookUpUIElementById["factoryCode"].isRequired = true;
            }

            this.lookUpUIElementById["programCode"].isRequired = false;
            if (this.amTypeData.programValidate == "V") {
                this.lookUpUIElementById["programCode"].isRequired = true;
            }

            this.lookUpUIElementById["project"].isRequired = false;
            if (this.amTypeData.projectValidate == "V") {
                this.lookUpUIElementById["project"].isRequired = true;
            }

            this.lookUpUIElementById["fracasIdentifier"].isRequired = false;
            if (this.amTypeData.fracasValidate == "V") {
                this.lookUpUIElementById["fracasIdentifier"].isRequired = true;
            }

            this.lookUpUIElementById["customerNumber"].isRequired = false;
            if (this.amTypeData.customerValidate == "V") {
                this.lookUpUIElementById["customerNumber"].isRequired = true;
            }

            this.lookUpUIElementById["summary"].isRequired = false;
            if (this.amTypeData.forceSummary == "T") {
                this.lookUpUIElementById["summary"].isRequired = true;
            }

            this.lookUpUIElementById["siteCode"].isRequired = false;
            if (this.userData.businessUnitObj.activateSupplierBySiteCode == "T" && this.lookUpUIElementById["supplier"].isRequired == true) {
                this.lookUpUIElementById["siteCode"].isRequired = true;
            }

            this.lookUpUIElementById["scheduledDate"].isRequired = false;
            if (!this.lookUpUIElementById["scheduledDate"].isReadOnly) {
                this.lookUpUIElementById["scheduledDate"].isRequired = true;
            }
        }
    }

    clickSaveIdentification() {
        if (!this.checkSummaryLength()) {
            return;
        }
        //phase 2 implementation.
        if (this.validateFields()) {
            let amAuditToCommList = [];
            let amAuditToPnList = [];
            let amAuditToPartGrp = [];
            let amAuditToProcessCode = [];
            let isAuditCreating = true;
            if (this.auditIdentificationData.amRecord.amRecordPk && this.auditIdentificationData.amRecord.amRecordPk != 0) {
                isAuditCreating = false;
            }
            if (isAuditCreating) {
                this.auditIdentificationData.amRecord.objCommentMtsn = 0;
                this.auditIdentificationData.amRecord.revision = 0;
                amAuditToCommList = this.commodityCodeListData;
                amAuditToPnList = this.partNumberListData;
                amAuditToPartGrp = this.partGroupListData;
                amAuditToProcessCode = this.processCodeListData;
            }
            this.auditIdentificationData.amRecord.objCommentText = this.auditIdentificationData.objCommentText;
            if (this.auditIdentificationData.amRecord.scheduledDate) {
                this.auditIdentificationData.amRecord.scheduledDate = this.dateToFrmtDate(this.auditIdentificationData.amRecord.scheduledDate);
            }
            if (this.auditIdentificationData.amRecord.dateApproved) {
                this.auditIdentificationData.amRecord.dateApproved = this.dateToFrmtDate(this.auditIdentificationData.amRecord.dateApproved);
            }

            if (this.auditIdentificationData.amRecord.dateCompleted) {
                this.auditIdentificationData.amRecord.dateCompleted = this.frmtDateDetailedToDate(this.auditIdentificationData.amRecord.dateCompleted, true);
            }

            if (this.auditIdentificationData.amRecord.dateStarted) {
                this.auditIdentificationData.amRecord.dateStarted = this.frmtDateDetailedToDate(this.auditIdentificationData.amRecord.dateStarted, true);
            }

            if (this.auditIdentificationData.amRecord.dateModified) {
                this.auditIdentificationData.amRecord.dateModified = this.frmtDateDetailedToDate(this.auditIdentificationData.amRecord.dateModified, true);
            }

            this.auditIdentificationData.amRecord.isAuditViewOnly = this.domain.auditIdentificationTabParams.isAuditViewOnly;

            let params = {
                "amRecord":                this.auditIdentificationData.amRecord,
                "isAuditUpdating":         !isAuditCreating,
                "isAuditCreating":         isAuditCreating,
                "amAuditToCommList":       amAuditToCommList,
                "amAuditToPnList":         amAuditToPnList,
                "amAuditToPartGrp":        amAuditToPartGrp,
                "amAuditToProcessCode":    amAuditToProcessCode,
                "userAcceptedAllWarnings": this.userAcceptedAllWarnings
            };
            //Only scheduledDate is editable in the screen so we will not worry about other dates
            this.auditIdentificationService.createOrUpdateAudit(params).then(data =>{
                if (data.message) {
                    this.handleValidationErrors(data.message);
                } else {
                    if (this.auditIdentificationData.amRecord.amsn) {
                        this.auditIdentificationData = data.auditIdentificationData;
                        this.domain.amRecord = this.auditIdentificationData.amRecord;
                        this.saveCustomElementsData();
                        this.bindDataToScreen(data.auditIdentificationData);
                        this.setHeaderInfo(data.auditIdentificationData.amRecord, this.parentScope);
                        this.setRecord(data.auditIdentificationData.amRecord, this.parentScope);
                    } else {
                        this.auditIdentificationData = data.auditIdentificationData;
                        this.domain.amRecord = this.auditIdentificationData.amRecord;
                        this.saveCustomElementsData();
                        this.bindDataToScreen(data.auditIdentificationData);
                        this.setHeaderInfo(data.auditIdentificationData.amRecord, this.parentScope);
                        this.setRecord(data.auditIdentificationData.amRecord, this.parentScope);
                        let auditList = this.domain.getAuditList();
                        auditList.push(data.auditIdentificationData.amRecord);
                        this.domain.setAuditList(auditList);
                        let currentGridResults = this.domain.getCurrentGridResults();
                        currentGridResults.push(data.auditIdentificationData.amRecord);
                        this.domain.setCurrentGridResults(currentGridResults);
                        this.domain.currentAuditRecordIndex = this.domain.getCurrentGridResults().length - 1;
                    }
                    this.unlockAudit();
                    this.clearRecordChanged();
                }
            });
        } else {
            this.warningMessage = this.vari[0].ENTER_REQUIRED_FIELDS;
            angular.element('#warningMessAm').modal('show');
        }
    }

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMessAm').modal('show');
    }

    validateFields() {
        let isValid = true;

        if (this.lookUpUIElementById["location"].isRequired && this.isNullOrEmpty(this.auditIdentificationData.amRecord.location)) {
            this.lookUpUIElementById["location"].drawRedBorder = true;
            isValid = false;
        } else {
            this.lookUpUIElementById["location"].drawRedBorder = false;
        }

        if (this.lookUpUIElementById["supplier"].isRequired && this.isNullOrEmpty(this.auditIdentificationData.amRecord.supplier)) {
            this.lookUpUIElementById["supplier"].drawRedBorder = true;
            isValid = false;
        } else {
            this.lookUpUIElementById["supplier"].drawRedBorder = false;
        }

        if (this.lookUpUIElementById["factoryCode"].isRequired && this.isNullOrEmpty(this.auditIdentificationData.amRecord.factoryCode)) {
            this.lookUpUIElementById["factoryCode"].drawRedBorder = true;
            isValid = false;
        } else {
            this.lookUpUIElementById["factoryCode"].drawRedBorder = false;
        }

        if (this.lookUpUIElementById["programCode"].isRequired && this.isNullOrEmpty(this.auditIdentificationData.amRecord.programCode)) {
            this.lookUpUIElementById["programCode"].drawRedBorder = true;
            isValid = false;
        } else {
            this.lookUpUIElementById["programCode"].drawRedBorder = false;
        }

        if (this.lookUpUIElementById["project"].isRequired && this.isNullOrEmpty(this.auditIdentificationData.amRecord.project)) {
            this.lookUpUIElementById["project"].drawRedBorder = true;
            isValid = false;
        } else {
            this.lookUpUIElementById["project"].drawRedBorder = false;
        }

        if (this.lookUpUIElementById["fracasIdentifier"].isRequired && this.isNullOrEmpty(this.auditIdentificationData.amRecord.fracasIdentifier)) {
            this.lookUpUIElementById["fracasIdentifier"].drawRedBorder = true;
            isValid = false;
        } else {
            this.lookUpUIElementById["fracasIdentifier"].drawRedBorder = false;
        }

        if (this.lookUpUIElementById["customerNumber"].isRequired && this.isNullOrEmpty(this.auditIdentificationData.amRecord.customerNumber)) {
            this.lookUpUIElementById["customerNumber"].drawRedBorder = true;
            isValid = false;
        } else {
            this.lookUpUIElementById["customerNumber"].drawRedBorder = false;
        }

        if (this.lookUpUIElementById["summary"].isRequired && this.isNullOrEmpty(this.auditIdentificationData.amRecord.summary)) {
            this.lookUpUIElementById["summary"].drawRedBorder = true;
            isValid = false;
        } else {
            this.lookUpUIElementById["summary"].drawRedBorder = false;
        }

        if (this.lookUpUIElementById["siteCode"].isRequired && this.isNullOrEmpty(this.auditIdentificationData.amRecord.siteCode)) {
            this.lookUpUIElementById["siteCode"].drawRedBorder = true;
            isValid = false;
        } else {
            this.lookUpUIElementById["siteCode"].drawRedBorder = false;
        }

        if (this.lookUpUIElementById["scheduledDate"].isRequired && this.isNullOrEmpty(this.auditIdentificationData.amRecord.scheduledDate)) {
            this.lookUpUIElementById["scheduledDate"].drawRedBorder = true;
            isValid = false;
        } else {
            this.lookUpUIElementById["scheduledDate"].drawRedBorder = false;
        }

        return isValid;
    }

    clickHideWarning() {
        angular.element('#warningMessAm').modal('hide');
    }

    //Commodity Code tab
    insertCommodityCode() {
        this.findFormLoaded.commodity = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#commodityQuery').modal('show');
            openCommodityFindForm(this);
        }, 0);
    }

    commodityFindFormGridClickOK(selectedRows) {
        angular.element('#commodityQuery').modal('hide');
        //valid
        if (selectedRows) {
            let isCommodityExist = false;
            let duplicateCode = "";
            parentLoop: for (let j = 0; j < selectedRows.length; j++) {
                for (let i = 0; i < this.commodityCodeListData.length; i++) {
                    if (selectedRows[j].commRefNum == this.commodityCodeListData[i].commRefNum) {
                        isCommodityExist = true;
                        duplicateCode = selectedRows[j].commRefNum;
                        break parentLoop;
                    }
                }
            }

            if (isCommodityExist) {
                this.warningMessage = "A duplicate Commodity Code already exist in the database. Please re re-enter.";
                angular.element('#warningMessAm').modal('show');
            } else {
                // save grid data
                for (let i = 0; i < selectedRows.length; i++) {
                    let element = {
                        "commRefNum":       selectedRows[i].commRefNum,
                        "description":      selectedRows[i].commDesc,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "amsn":             this.auditIdentificationData.amRecord.amsn,
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": selectedRows[i].businessUnit
                    };
                    this.commodityCodeListData.push(element);
                }

                if (this.auditIdentificationData.amRecord.amsn && this.auditIdentificationData.amRecord.amsn > 0) {
                    let params = {
                        "amAuditToCommList": this.commodityCodeListData,
                        "amsn":              this.auditIdentificationData.amRecord.amsn
                    };

                    this.auditIdentificationService.saveAmAuditToCommodity(params).then(data => {
                        if (data.message) {
                            if (data.message.indexOf("exception") >= 0) {
                                this.warningMessage = data.message;
                            } else {
                                this.warningMessage = this.vari[0][data.message];
                            }
                            angular.element('#warningMessAm').modal('show');
                        } else {
                            this.commodityCodeListData = data.amAuditToCommList;
                        }
                    });
                }
            }
        }
    }

    deleteCommodityCode() {
        let dataGrid = getGridInstance(this.gridContainerForCommodityCodeList);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            if (!this.auditIdentificationData.amRecord.amsn) {
                $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();

                let self = this;
                angular.forEach(rowKeys, (row, key) => {
                    $log.info('clickDelete row', row);
                    let rIndex = gridGetRowIndexByKey(self.gridContainerForCommodityCodeList, row);
                    gridDeleteRow(self.gridContainerForCommodityCodeList, rIndex);
                });
            } else {
                let params = {
                    "amAuditToCommList": selectedRows,
                    "amsn":              this.auditIdentificationData.amRecord.amsn
                };
                this.auditIdentificationService.deleteAmAuditToCommodity(params).then(data =>{
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMessAm').modal('show');
                    } else {
                        this.commodityCodeListData = data.amAuditToCommList;
                    }
                });
            }
        }
    }

    openCustomerFindForm() {
        this.findFormLoaded.customer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this, 'AM');
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        this.auditIdentificationData.amRecord.customerNumber = selectedRow[0].customer;
    }

    // Part Number tab

    insertPartNumber() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm(this);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element('#partNumberQuery').modal('hide');
        //valid
        if (selectedRows) {
            let isPartNumberExist = false;
            let duplicatePn = "";
            parentLoop: for (let j = 0;j < selectedRows.length ;j++) {
                for (let i = 0;i < this.partNumberListData.length; i++) {
                    if (selectedRows[j].partNumber == this.partNumberListData[i].partNumber) {
                        isPartNumberExist = true;
                        duplicatePn = selectedRows[j].partNumber;
                        break parentLoop;
                    }
                }
            }

            if (isPartNumberExist) {
                this.warningMessage = "A duplicate Part Number already exist in the database. Please re-enter.";
                angular.element('#warningMessAm').modal('show');
            } else {
                // save grid data
                for (let i = 0;i < selectedRows.length;i++) {
                    let element = {
                        "partNumber":       selectedRows[i].partNumber,
                        "description":      selectedRows[i].partDesc,
                        "partRevision":     selectedRows[i].partRevision,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "amsn":             this.auditIdentificationData.amRecord.amsn,
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": selectedRows[i].businessUnit
                    };
                    this.partNumberListData.push(element);
                }
                if (this.auditIdentificationData.amRecord.amsn && this.auditIdentificationData.amRecord.amsn > 0) {
                    let params = {
                        "amAuditToPnList": this.partNumberListData,
                        "amsn":            this.auditIdentificationData.amRecord.amsn
                    };
                    this.auditIdentificationService.saveAmAuditToPartNumber(params).then(data =>{
                        if (data.message) {
                            if (data.message.indexOf("exception") >= 0) {
                                this.warningMessage = data.message;
                            } else {
                                this.warningMessage = this.vari[0][data.message];
                            }
                            angular.element('#warningMessAm').modal('show');
                        } else {
                            this.partNumberListData = data.amAuditToPnList;
                        }
                    });
                }
            }
        }
    }

    deletePartNumber() {
        let dataGrid = getGridInstance(this.gridContainerForPartNumberList);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            if (!this.auditIdentificationData.amRecord.amsn) {
                $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();

                let self = this;
                angular.forEach(rowKeys, (row, key) => {
                    $log.info('clickDelete row', row);
                    let rIndex = gridGetRowIndexByKey(self.gridContainerForPartNumberList, row);
                    gridDeleteRow(self.gridContainerForPartNumberList, rIndex);
                });
            } else {
                let params = {
                    "amAuditToPnList": selectedRows,
                    "amsn":            this.auditIdentificationData.amRecord.amsn
                };
                this.auditIdentificationService.deleteAmAuditToPartNumber(params).then(data =>{
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMessAm').modal('show');
                    } else {
                        this.partNumberListData = data.amAuditToPnList;
                    }
                });
            }
        }
    }

    unlockAudit(cleanup) {
        if ( !this.domain.lockedByOther ) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "amSn":         this.amsn
            };
            $log.info('params: ' + params);
            this.dataService.unlockAudit(params, cleanup);
            this.domain.lockedSn = 0;
        }
    }

    //PartGroup Find Form

    openFindFormForPartGroup() {
        this.findFormLoaded.partgroup = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartGroupFindForm(this);
            angular.element("#partGroupQuery").modal("show");
        }, 0);
    }

    partGroupFindFormGridClickOK(selectedRows) {
        angular.element("#partGroupQuery").modal("hide");
        //valid
        if (selectedRows) {
            self = this;
            let isPartGroupExist = false;
            let duplicateGroup = "";
            parentLoop: for (let j = 0;j < selectedRows.length;j++) {
                for (let i = 0;i < this.partGroupListData.length; i++) {
                    if (selectedRows[j].partGroup == this.partGroupListData[i].partGroup) {
                        isPartGroupExist = true;
                        duplicateGroup = selectedRows[j].partGroup;
                        break parentLoop;
                    }
                }
            }

            if (isPartGroupExist) {
                this.warningMessage = "A duplicate Part Group already exists in the database. Please re-enter.";
                angular.element("#warningMess").modal("show");
            } else {
                //save grid data
                for (let i = 0;i < selectedRows.length;i++) {
                    let element = {
                        "amsn":             this.auditIdentificationData.amRecord.amsn,
                        "partGroup":        selectedRows[i].partGroup,
                        "description":      selectedRows[i].partGroupDesc,
                        "businessUnit":     this.userData.businessUnit,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "origBusinessUnit": selectedRows[i].businessUnit
                    };
                    this.partGroupListData.push(element);
                }
                if (this.auditIdentificationData.amRecord.amsn && this.auditIdentificationData.amRecord.amsn > 0) {
                    let params = {
                        "amAuditToPartGrp": this.partGroupListData,
                        "amsn":             this.auditIdentificationData.amRecord.amsn
                    };
                    this.auditIdentificationService.savePartGroupList(params).then(data =>{
                        if (data.message) {
                            if (data.message.indexOf("exception") >= 0) {
                                this.warningMessage = data.message;
                            } else {
                                this.warningMessage = this.vari[0][data.message];
                            }
                            angular.element('#warningMessAm').modal('show');
                        } else {
                            this.partGroupListData = data.amAuditToPartGrp;
                        }
                    });
                }
            }
        }
    }

    deletePartGroup() {
        let dataGrid = getGridInstance(this.gridContainerForPartGroupList);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            if (!this.auditIdentificationData.amRecord.amsn) {
                $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();

                let self = this;
                angular.forEach(rowKeys, (row, key) => {
                    $log.info('clickDelete row', row);
                    let rIndex = gridGetRowIndexByKey(self.gridContainerForPartGroupList, row);
                    gridDeleteRow(self.gridContainerForPartGroupList, rIndex);
                });
            } else {
                let params = {
                    "amAuditToPartGrp": selectedRows,
                    "amsn":             this.auditIdentificationData.amRecord.amsn
                };
                this.auditIdentificationService.deletePartGroupList(params).then(data =>{
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMessAm').modal('show');
                    } else {
                        this.partGroupListData = data.amAuditToPartGrp;
                    }
                });
            }
        }
    }

    //ProcessCode Find Form

    openFindFormForProcessCode() {
        this.findFormLoaded.processCode = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openProcessCodeFindForm(this, true);
            angular.element("#processCodeQuery").modal("show");
        }, 0);
    }

    processCodeFindFormGridClickOK(selectedRows) {
        angular.element("#processCodeQuery").modal("hide");
        //valid
        if (selectedRows) {
            self = this;
            let isProcessCodeExist = false;
            let duplicateGroup = "";
            parentLoop: for (let j = 0;j < selectedRows.length;j++) {
                for (let i = 0;i < this.processCodeListData.length; i++) {
                    if (selectedRows[j].processCode == this.processCodeListData[i].processCode) {
                        isProcessCodeExist = true;
                        duplicateGroup = selectedRows[j].processCode;
                        break parentLoop;
                    }
                }
            }

            if (isProcessCodeExist) {
                this.warningMessage = "A duplicate Process Code already exists in the database. Please re-enter.";
                angular.element("#warningMess").modal("show");
            } else {
                //save grid data
                for (let i = 0;i < selectedRows.length;i++) {
                    let element = {
                        "amsn":             this.auditIdentificationData.amRecord.amsn,
                        "processCode":      selectedRows[i].processCode,
                        "description":      selectedRows[i].processDesc,
                        "businessUnit":     this.userData.businessUnit,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "origBusinessUnit": selectedRows[i].businessUnit
                    };
                    this.processCodeListData.push(element);
                }
                if (this.auditIdentificationData.amRecord.amsn && this.auditIdentificationData.amRecord.amsn > 0) {
                    let params = {
                        "amAuditToProcessCode": this.processCodeListData,
                        "amsn":                 this.auditIdentificationData.amRecord.amsn
                    };
                    this.auditIdentificationService.saveProcessCodeList(params).then(data =>{
                        if (data.message) {
                            if (data.message.indexOf("exception") >= 0) {
                                this.warningMessage = data.message;
                            } else {
                                this.warningMessage = this.vari[0][data.message];
                            }
                            angular.element('#warningMessAm').modal('show');
                        } else {
                            this.processCodeListData = data.amAuditToProcessCode;
                        }
                    });
                }
            }
        }
    }

    deleteProcessCode() {
        let dataGrid = getGridInstance(this.gridContainerForProcessCodeList);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            if (!this.auditIdentificationData.amRecord.amsn) {
                $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();

                let self = this;
                angular.forEach(rowKeys, (row, key) => {
                    $log.info('clickDelete row', row);
                    let rIndex = gridGetRowIndexByKey(self.gridContainerForProcessCodeList, row);
                    gridDeleteRow(self.gridContainerForProcessCodeList, rIndex);
                });
            } else {
                let params = {
                    "amAuditToProcessCode": selectedRows,
                    "amsn":                 this.auditIdentificationData.amRecord.amsn
                };
                this.auditIdentificationService.deleteProcessCodeList(params).then(data =>{
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMessAm').modal('show');
                    } else {
                        this.processCodeListData = data.amAuditToProcessCode;
                    }
                });
            }
        }
    }

    //Audit Objective/ memo Text
    insertMemoText() {
        this.findFormLoaded.memotext = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openMemoTextFindForm(this);
            angular.element("#memoTextQuery").modal("show");
        }, 0);
    }

    memoTextFindFormGridClickOK(data) {
        angular.element("#memoTextQuery").modal("hide");

        if (this.auditIdentificationData.objCommentText) {
            this.auditIdentificationData.objCommentText = data + this.auditIdentificationData.objCommentText;
        } else {
            this.auditIdentificationData.objCommentText = data;
        }
        this.updatedObjComment();
    }

    openAssignedToFindForm() {
        this.findFormLoaded.reassign = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            if (!this.domain.isAuditReadOnly) {
                this.fromAssignedTo = true;
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.amRecord.supplier, this.amRecord.siteCode, true, true, true);
                openPersonApprovalGroupModal(this, "AM_IDENTIFICATION_ASSIGN_TO", false, false, supplierRestObj);
            }
        }, 0);
    }

    openToBeAuditedFindForm() {
        this.findFormLoaded.reassign = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            if (!this.domain.isAuditReadOnly) {
                this.fromToBeAudited = true;
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.amRecord.supplier, this.amRecord.siteCode, true, true, true);
                openPersonApprovalGroupModal(this, "AM_IDENTIFICATION", false, false, supplierRestObj);
            }
        }, 0);
    }

    setValueFromAssigneeFindForm(newValue) {
        if (this.fromAssignedTo) {
            if (this.amRecord.supplier) {
                let params = {
                    "loginId":  newValue,
                    "supplier": this.amRecord.supplier,
                    "siteCode": this.amRecord.siteCode
                };
                this.dataService.validateAssignToData(params, true).then(data => {
                    if (data.data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.auditIdentificationData.amRecord.assignedTo = newValue;
                        this.fromAssignedTo = false;
                    }
                });
            } else {
                this.auditIdentificationData.amRecord.assignedTo = newValue;
                this.fromAssignedTo = false;
            }
        } else if (this.fromToBeAudited) {
            this.auditIdentificationData.amRecord.toBeAudited = newValue;
            this.fromToBeAudited = false;
        }
        this.dataUpdated();
    }

    openAmSupplierFindForm() {
        this.findFormLoaded.supplier = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            if (this.isNcViewOnly != true) {
                angular.element('#supplierQuery').modal('show');
                openSupplierFindForm(this);
            }
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        let supplierNumber = lodash.get(supplierRowData, "supplierNumber", "");
        let vName = lodash.get(supplierRowData, "vName", "");

        if (this.isFromPreview || this.isFromInitiate) {
            this.setParams.supplier = supplierNumber;
            this.updateSiteCode();
            return;
        }
        if (supplierRowData && supplierRowData.siteCode) {
            this.auditIdentificationData.amRecord.siteCode = supplierRowData.siteCode;
        } else {
            this.auditIdentificationData.amRecord.siteCode = "";
        }

        //To differentiate incase of mutiple supplier fields, set a flag and then assign the value
        this.auditIdentificationData.amRecord.supplier = supplierNumber;
        this.auditIdentificationData.amRecord.vname = vName;
        this.dataUpdated();
    }

    updatedObjComment() {
        if (!this.domain.isAuditReadOnly) {
            this.auditIdentificationData.amRecord.isTextRevised = "T";
            this.dataUpdated();
        }
    }

    saveObjectiveAttachments(attachmentGrp) {
        this.auditIdentificationData.amRecord.attachmentGrp2 = attachmentGrp;
        this.dataUpdated();
    }

    getDefaultContacts() {
        if (this.amRecord && this.amRecord.supplier) {
            let params = {
                "supplier":     this.amRecord.supplier,
                "siteCode":     this.isNullOrEmpty(this.amRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.amRecord.siteCode,
                "businessUnit": this.amRecord.businessUnit
            };
            var self = this;
            this.dataService.getSupplierDefaultContacts(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element('#warningMessAm').modal('show');
                } else {
                    self.domain.defaultContacts = [];
                    if ( data.data.contactList.length > 0 ) {
                        self.domain.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            self.domain.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    reassignAmPrompt() {
        if ( this.isNullOrEmpty(this.amRecord.amsn) || this.amRecord.amsn == 0 ) {
            this.warningMessage = this.vari[0].SAVE_BEFORE_REASSIGN;
            angular.element('#warningMessAm').modal('show');
            return;
        }
        this.lockAudit(this.amRecord.amsn).then(data => {
            if (this.domain.selectedListRow.amsn == this.domain.lockedSn ) {
                this.reassignmentSupplier = this.amRecord.supplier;
                this.reassignmentSiteCode = this.amRecord.siteCode;
                this.findFormLoaded.reassign = true;
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.amRecord.supplier, this.amRecord.siteCode, true, true, true);
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    angular.element('#reassignModel').modal('show');
                    openReassignModal(this.amRecord.auditType, this, "AM", false, supplierRestObj);
                }, 0);
            } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelReassignModal() {
        this.unlockAudit();
    }

    reassignAm(toWho) {
        if (!this.isNullOrEmpty(this.amRecord.assignedTo) && this.amRecord.assignedTo == toWho) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            angular.element('#warningMessAm').modal('show');
            this.unlockAudit();
        } else if (!this.isNullOrEmpty(this.amRecord.amsn) && this.amRecord.amsn != 0) {
            if (!this.isNullOrEmpty(this.amRecord.supplier)) {
                let params = {
                    "loginId":  toWho,
                    "supplier": this.amRecord.supplier,
                    "siteCode": this.amRecord.siteCode
                };
                this.dataService.validateAssignToData(params, true).then(data => {
                    if (data.data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.validateDocumentReassignment(toWho);
                    }
                });
            } else {
                this.validateDocumentReassignment(toWho);
            }
        } else {
            this.warningMessage = this.vari[0].SAVE_BEFORE_REASSIGN;
            angular.element('#warningMessAm').modal('show');
            this.unlockAudit();
        }
    }

    validateDocumentReassignment(toWho) {
        let validationParams = {
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    toWho,
            "supplier":                   this.amRecord.supplier,
            "siteCode":                   this.amRecord.siteCode,
            "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode
        };
        this.dataService.validateDocumentReassignmentUser(validationParams).then( data => {
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessAm').modal('show');
                this.unlockAudit();
            } else if (!data.data.valid) {
                this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                angular.element('#warningMessAm').modal('show');
                this.unlockAudit();
            } else {
                let params = {
                    "amsn":     this.amRecord.amsn,
                    "assignTo": toWho
                };
                this.dataService.reassignAudit(params).then(data =>{
                    $log.info("reassignAm: " + data);
                    $log.info("message: " + data.data.message);
                    if (data.data.message) {
                        this.warningMessage = this.vari[0][data.data.message];
                        angular.element('#warningMessAm').modal('show');
                    } else {
                        this.updateRecordFieldAfterReassign(data.data);
                        this.applyMenuItemAccess();
                        this.warningMessage = this.vari[0].RECORD_REASSIGNED + " " + data.data.assignedTo;
                        angular.element('#warningMessAm').modal('show');
                    }
                    this.unlockAudit();
                });
            }
        });
    }

    updateRecordFieldAfterReassign(rec) {
        this.amRecord.whoModified = rec.whoModified;
        this.amRecord.dateModified = rec.dateModified;
        this.amRecord.revision = rec.revision;
        this.amRecord.assignedTo = rec.assignedTo;
        this.amRecord.assignedToName = rec.assignedToName;
        this.setHeaderInfo(this.amRecord, this.parentScope);
    }

    isNullOrEmpty(field) {
        if (!field) {
            if (field === 0) {
                return false;
            }
            return true;
        }
        return false;
    }

    // Audit set Parameters
    openAuditSetParameters(isPreview) {
        this.setParams = {
            "supplier":     this.auditIdentificationData.amRecord.supplier,
            "siteCode":     this.auditIdentificationData.amRecord.siteCode,
            "project":      this.auditIdentificationData.amRecord.project,
            "locationCode": this.auditIdentificationData.amRecord.location,
            "factoryCode":  this.auditIdentificationData.amRecord.factoryCode
        };

        this.previewSiteCodeList = this.auditIdentificationData.amRecord.siteCodeList;

        this.isSupplierReadOnly = false;
        if (this.setParams.supplier && this.setParams.supplier.trim() != "") {
            this.isSupplierReadOnly = true;
        }

        this.isSiteCodeReadOnly = false;
        if (this.setParams.siteCode && this.setParams.siteCode.trim() != "") {
            this.isSiteCodeReadOnly = true;
        }

        this.isProjectReadOnly = false;
        if (this.setParams.project && this.setParams.project.trim() != "") {
            this.isProjectReadOnly = true;
        }

        this.isLocationCodeReadOnly = false;
        if (this.setParams.locationCode && this.setParams.locationCode.trim() != "") {
            this.isLocationCodeReadOnly = true;
        }

        this.isFactoryCodeReadOnly = false;
        if (this.setParams.factoryCode && this.setParams.factoryCode.trim() != "") {
            this.isFactoryCodeReadOnly = true;
        }

        this.isLocationCodeReq = false;
        if (this.lookUpUIElementById["location"].isRequired == true) {
            this.isLocationCodeReq = true;
        }

        this.isSupplierReq = false;
        if (this.lookUpUIElementById["supplier"].isRequired == true) {
            this.isSupplierReq = true;
        }

        this.isFactoryCodeReq = false;
        if (this.lookUpUIElementById["factoryCode"].isRequired == true) {
            this.isFactoryCodeReq = true;
        }

        this.isProjectReq = false;
        if (this.lookUpUIElementById["project"].isRequired == true) {
            this.isProjectReq = true;
        }

        this.isSiteCodeReq = false;
        if (this.lookUpUIElementById["siteCode"].isRequired == true) {
            this.isSiteCodeReq = true;
        }

        this.isFromPreview = isPreview ? true : false;
        if (isPreview) {
            angular.element('#setAuditParams').modal('show');
        } else {
            this.lockAudit(this.domain.selectedListRow.amsn).then(data => {
                if (this.domain.selectedListRow.amsn == this.domain.lockedSn ) {
                    angular.element('#setAuditParams').modal('show');
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    cancelSetAuditParameters(isPreview) {
        if (!isPreview) {
            this.unlockAudit();
        }
        this.isFromPreview = false;
        this.isFromInitiate = false;
    }

    clickOkSetAuditParameters(isPreview) {
        if (this.domain && this.domain.getAmType() && this.domain.getAmType().reqSupSiteCode == 'T' &&
            (!this.setParams.siteCode || !this.setParams.supplier)) {
            this.warningMessage = this.getVariMessage("SUPPLIER_SITECODE_REQ_ON_AM_INITIATE");
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.isFromPreview = false;
            this.isFromInitiate = false;
            return;
        }

        const self = this;
        if (this.setParams.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.setParams.supplier);
        }
        let params = {
            "amsn":         this.auditIdentificationData.amRecord.amsn,
            "supplier":     this.setParams.supplier,
            "siteCode":     this.setParams.siteCode,
            "project":      this.setParams.project,
            "locationCode": this.setParams.locationCode,
            "factoryCode":  this.setParams.factoryCode,
            "auditType":    this.auditIdentificationData.amRecord.auditType,
            "typeRev":      this.auditIdentificationData.amRecord.auditTypeRev,
            "businessUnit": this.userData.businessUnit,
            "isPreview":    isPreview ? true : false
        };
        this.auditIdentificationService.auditInitiate(params).then(data =>{
            if (data.message == "NO_CRITERIA_EXIST") {
                this.warningMessage = this.vari[0][data.message];
                angular.element('#warningMessAm').modal('show');
            } else if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessAm').modal('show');
            } else {
                if (isPreview) {
                    this.domain.previewCritDataList = data.criteriaDetailsResponseListDTO || [];
                    this.openPreviewCritGridModal();
                } else {
                    this.auditIdentificationData.amRecord = data.amRecord;
                    this.amRecord = data.amRecord;
                    this.domain.amRecord = data.amRecord;
                    this.domain.selectedListRow = this.amRecord;
                    let auditList = this.domain.getAuditList();
                    let self = this;
                    auditList.forEach(function(row) {
                        if (row.amsn == self.auditIdentificationData.amRecord.amsn) {
                            row.auditStatus = "S";
                            return;
                        }
                    });
                    this.loadUILayout(data.amRecord.auditType, data.amRecord.auditTypeRev);
                    this.updateViews();
                    this.setHeaderInfo(this.amRecord, this.parentScope);
                    this.dataChanged = false;
                    this.unlockAudit();
                    this.clearRecordChanged();
                    self.$state.go('app.auditprocess.auditresult');
                }
            }
            this.isFromPreview = false;
            this.isFromInitiate = false;
            if (!isPreview) {
                this.unlockAudit();
            }
        });
    }

    //program find form
    programFindForm() {
        this.findFormLoaded.program = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this);
        }, 0);
    }

    programFindFormGridClickOK(programRowData) {
        angular.element('#programQuery').modal('hide');
        this.auditIdentificationData.amRecord.programCode = programRowData[0].programCode;
        this.dataUpdated();
    }

    //project find form
    projectFindForm() {
        this.findFormLoaded.project = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }

    projectFindFormGridClickOK(projectRowData) {
        angular.element('#projectQuery').modal('hide');
        this.auditIdentificationData.amRecord.project = projectRowData[0].project;
        this.populateProjectRelatedFields(projectRowData[0]);
    }

    lookUpProject() {
        let project = lodash.get(this, "auditIdentificationData.amRecord.project", null);
        if (!this.isNullOrEmpty(project)) {
            let params = {
                "project":      project,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data =>{
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.projectList && data.data.projectList.length > 0) {
                    this.populateProjectRelatedFields(data.data.projectList[0]);
                } else {
                    this.populateProjectRelatedFields({});
                }
            });
        } else {
            this.populateProjectRelatedFields({});
        }
    }

    populateProjectRelatedFields(projectRecord) {
        if (this.auditIdentificationData.amRecord) {
            this.auditIdentificationData.amRecord.projectDesc = projectRecord.projectDesc;
            this.auditIdentificationData.amRecord.priorityRating = projectRecord.priorityRating;
            if (projectRecord.contract) {
                this.auditIdentificationData.amRecord.contract = projectRecord.contract;
            }
            this.dataUpdated();
        }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    //factory find form
    openAmFactoryFindForm() {
        this.findFormLoaded.factory = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#factoryQuery').modal('show');
            openFactoryFindForm(this);
        }, 0);
    }
    factoryFindFormGridClickOK(RowData) {
        angular.element('#factoryQuery').modal('hide');
        this.auditIdentificationData.amRecord.factoryCode = RowData[0].factoryCode;
        this.dataUpdated();
    }

    //Location find form
    openLocationFindForm() {
        this.findFormLoaded.location = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {};
            findFormParams.moduleType = "AM";

            angular.element('#locationQuery').modal('show');
            openLocationFindForm(this, findFormParams);
        }, 0);
    }

    locationFindFormGridClickOK(RowData) {
        angular.element('#locationQuery').modal('hide');
        this.auditIdentificationData.amRecord.location = RowData[0].locateCode;
        this.dataUpdated();
    }

    drilldownApprovedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.auditIdentificationData.amRecord.whoApproved, this.vari[0].APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownAuditPerformedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.auditIdentificationData.amRecord.auditPerformedBy, this.vari[0].AUDIT_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownCompletedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.auditIdentificationData.amRecord.inspBy, this.vari[0].COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownStartedBy() {
        if (this.isFromAmUIConfig) {
            return;
        }
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.auditIdentificationData.amRecord.startedBy, this.vari[0].STARTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownRevisedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.auditIdentificationData.amRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownProcessCodeRevisedBy(index) {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let datagrid = getGridInstance(this.gridContainerForProcessCodeList);
            let key = datagrid.getKeyByRowIndex(index);
            if (key) {
                datagrid.byKey(key).then(data => {
                    this.viewInfoDrilldown(data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                });
            }
        }, 0);
    }

    drilldownCommodityCodeRevisedBy(index) {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let datagrid = getGridInstance(this.gridContainerForCommodityCodeList);
            let key = datagrid.getKeyByRowIndex(index);
            if (key) {
                datagrid.byKey(key).then(data => {
                    this.viewInfoDrilldown(data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                });
            }
        }, 0);
    }

    drilldownPartGroupRevisedBy(index) {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let datagrid = getGridInstance(this.gridContainerForPartGroupList);
            let key = datagrid.getKeyByRowIndex(index);
            if (key) {
                datagrid.byKey(key).then(data => {
                    this.viewInfoDrilldown(data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                });
            }
        }, 0);
    }

    drilldownPartNumberRevisedBy(index) {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let datagrid = getGridInstance(this.gridContainerForPartNumberList);
            let key = datagrid.getKeyByRowIndex(index);
            if (key) {
                datagrid.byKey(key).then(data => {
                    this.viewInfoDrilldown(data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                });
            }
        }, 0);
    }

    setIsStatusViewOnly(disabled) {
        this.isStatusViewOnly = disabled;
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || super.objectIsEmpty(this.auditIdentificationData);
    }

    hideReassign() {
        return (!this.auditIdentificationData.amRecord || this.domain.isAuditReadOnly);
    }

    /** Disable and enable field based on Am type */
    setElementState ( element, readOnlyValue, validateValue, forceRequired, editWoRevValue ) {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() ) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !( this.domain.isAuditReadOnly ||
                ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = !this.domain.userHasViewAccessAmType;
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
                this.criticalView = this.criticalView.filter(function (el) {
                    return el.id != element;
                });
                this.standardView = this.standardView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableTypeFields () {
        let amType = this.domain.getAmType();
        this.setElementState( "summary", "F", "N", amType.forceSummary); //SUPPLIER
        this.setElementState( "supplier", "F", amType.supplierValidate, "F" ); //SUPPLIER
        this.setElementState( "siteCode", amType.lockSiteCode, amType.siteCodeValidate, "F" ); //SITE_CODE
        this.setElementState( "scheduledDate", "F", "N", "T"); //DATE_AUDIT_DUE
        this.setElementState( "dateCompleted", amType.lockDateCompleted, "O", "F" ); //DATE_COMPLETED
        this.setElementState("location", "F", amType.locationValidate, "F" ); //LOCATION_CODE
        this.setElementState("factoryCode", amType.lockFactoryFld, amType.factoryValidate, "F" ); //FACTORY_CODE
        this.setElementState("programCode", "F", amType.programValidate, "F" ); //PROGRAM_CODE
        this.setElementState("project", amType.lockProjectFld, amType.projectValidate, "F" ); //PROJECT
        this.setElementState("fracasIdentifier", "F", amType.fracasValidate, "F" ); //FRACAS_IDENTIFIER
        this.setElementState("customerNumber", this.userData.restrictCustomer ? "T" : "F", amType.customerValidate, "F" ); //CUSTOMER

        this.uiConfigSetup();
    }

    /**Prepare for Am Type setup. This function will be called only if user is coming from Am Type setup */
    uiConfigSetup() {
        this.setScreenViewOnly();
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateAmType(scope) {
        let self = scope;
        if (self.amTypeDomain && !self.amTypeDomain.isScreenReadOnly) {
            self.updateCustomElementValidations(self);
            self.amTypeDomain.currentSelectedRecord.forceSummary = self.lookUpUIElementById["summary"].forceRequired ? "T" : "F";
            self.amTypeDomain.currentSelectedRecord.supplierValidate = self.lookUpUIElementById["supplier"].validationType;
            self.lookUpUIElementById["scheduledDate"].forceRequired = true;
            self.amTypeDomain.currentSelectedRecord.lockSiteCode = self.lookUpUIElementById["siteCode"].isLocked ? "T" : "F";
            self.amTypeDomain.currentSelectedRecord.siteCodeValidate = self.lookUpUIElementById["siteCode"].validationType;
            self.amTypeDomain.currentSelectedRecord.lockDateCompleted = self.lookUpUIElementById["dateCompleted"].isLocked ? "T" : "F";
            self.amTypeDomain.currentSelectedRecord.locationValidate = self.lookUpUIElementById["location"].validationType;
            self.amTypeDomain.currentSelectedRecord.lockFactoryFld = self.lookUpUIElementById["factoryCode"].isLocked ? "T" : "F";
            self.amTypeDomain.currentSelectedRecord.factoryValidate = self.lookUpUIElementById["factoryCode"].validationType;
            self.amTypeDomain.currentSelectedRecord.programValidate = self.lookUpUIElementById["programCode"].validationType;
            self.amTypeDomain.currentSelectedRecord.lockProjectFld = self.lookUpUIElementById["project"].isLocked ? "T" : "F";
            self.amTypeDomain.currentSelectedRecord.projectValidate = self.lookUpUIElementById["project"].validationType;
            self.amTypeDomain.currentSelectedRecord.fracasValidate = self.lookUpUIElementById["fracasIdentifier"].validationType;
            self.amTypeDomain.currentSelectedRecord.customerValidate = self.lookUpUIElementById["customerNumber"].validationType;

            //set auditType record to edited
            self.amTypeDomain.recordEdited = true;
            self.amTypeDomain.saveDataDisable = false;
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [];
        if ( this.criticalView ) {
            combinedArrayOfAllSection.push(this.criticalView);
        }
        if ( this.standardView ) {
            combinedArrayOfAllSection.push(this.standardView);
        }
        combinedArrayOfAllSection.push(this.adminDrawerView);
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [];
        if ( this.criticalView ) {
            combinedArrayOfAllSection.push(this.criticalView);
        }
        if ( this.standardView ) {
            combinedArrayOfAllSection.push(this.standardView);
        }
        combinedArrayOfAllSection.push(this.adminDrawerView);
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateAmType);
    }

    openPreviewCritGridModal() {
        angular.element("#previewCritModal").modal("show");
        this.previewCritGridContainer = "previewCritGridContainer";
        this.previewCritGridConfig = this.getPreviewCritGridConfig();
    }

    getPreviewCritGridConfig() {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.auditIdentificationService.getCriteriaColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 250;
        // gridConfig.width = "100%";
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.previewCritGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if ((!selectedRows || selectedRows.length == 0) && this.domain.previewCritDataList[0]) {
                dataGrid.selectRows(this.domain.previewCritDataList[0], false);
            }
        };

        return gridConfig;
    }

    supplierDrillDownOpen() {
        if (this.isFromAmUIConfig) {
            return;
        }
        this.showInfoDrilldownFrom(this.auditIdentificationData.amRecord.supplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.auditIdentificationData.amRecord.siteCode);
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.findFormLoaded.infoDrillDown = true;
            this.timeout(() => {
                showInfoDrilldown(this, caption, params);
            }, 0);
        }
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            angular.element('#warningMessAm').modal('show');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";

            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    this.validData = false;

                    let element = Object.values(this.lookUpUIElementById).find(record => record.displayLabelID === errors[i].fieldName);
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById[element.id].displayLabelID]) + '\n';
                    if (this.focusId == "") {
                        this.focusId = errors[i].fieldName;
                    }
                } else {
                    this.savedDataWarningMsgs.push(errors[i].fieldName);
                }
            }

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#warningMessAm').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];
            this.focusId = key;
            this.warningMessage = this.vari[0].YES_NO_VARIABLE;
            this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][key]);
            angular.element('#warningMessYesNoAmIdent').modal('show');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.clickSaveIdentification();
            return true;
        }
    }

    IsJsonString(str) {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    clickWarningYes() {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        angular.element('#warningMessYesNoAmIdent').modal('hide');
        this.showNextWarningMessage();
    }

    clickWarningNo() {
        angular.element('#warningMessYesNoAmIdent').modal('hide');
        this.doFocus();
    }
}

export default AuditIdentificationController;
