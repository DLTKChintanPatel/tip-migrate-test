// LINT_TAG 43C55C40A389F2503D6FDCE4B860DAD93944D5398AEE73D739B7F1C7FB25BC37
'use strict';
import $log from 'hlog';
import ChangeManagementController from '../changeManagement.controller';
import { openAlternatePartFindForm } from '../../common/alternatePartFindForm/alternatePartFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import lodash from 'lodash';

class ChangeManagementIdentificationController extends ChangeManagementController {
    constructor(cmIdentificationService, dataService, $state, changeManagementDomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, cmTypeDomain, changeManagementService, notificationService) {
        super("cmIdentification", dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, cmTypeDomain);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent.vm;
        this.compile = $compile;
        this.location = $location;
        this.cmIdentificationService = cmIdentificationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};

        this.stateName = $state.current.name;
        this.isFromUIConfig = false;
        let self = this;
        if (this.stateName.includes('cmtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.cmRecord = {};
            this.cmTypeDomain = cmTypeDomain;
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
        }

        //if redirected from a ca-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("cmsn")) {
            let cmsn = url.searchParams.get("cmsn");
            if (cmsn) {
                this.cmsn = cmsn;
            }
        } else {
            this.cmsn = $stateParams.cmsn;
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "cmList tip:logout" );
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

        $scope.$on('CM_TYPE_RECORD_CHANGED', (event, recordSaved) => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        $scope.$on('CANCEL_CM_TYPE_CHANGES', () => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        $scope.$on(this.BROADCAST_MESSAGES.CREATE_CM, () => {
            this.initializeCmIdentificationFields();
        });

        $scope.$on(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        $scope.$on(this.BROADCAST_MESSAGES.SAVE_CM, () => {
            this.saveData();
        });

        $scope.$on(this.BROADCAST_MESSAGES.CM_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeCmIdentificationFields();
        });

        this.initializeCmIdentificationFields();

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CMIdentificationParentId", displayAdminPane);
        this.domain.currentTab = this.name;
        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "cmTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    initializeUILayout() {
        this.loadUILayout().then(() => {
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.adminDrawerView);
            this.assignUILayoutDataSources(this.criticalView);
            this.assignUILayoutDataSources(this.partView);
            this.assignUILayoutDataSources(this.standardView);
            this.assignUILayoutDataSources(this.referenceDocView);
            if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
                this.disableValidationIcons(this.adminDrawerView);
                this.disableValidationIcons(this.criticalView);
                this.disableValidationIcons(this.partView);
                this.disableValidationIcons(this.standardView);
                this.disableValidationIcons(this.referenceDocView);
            }
            this.lookUpUIElementById = super.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            if (this.isFromUIConfig) {
                this.cmRecord = {};
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.cmRecord);
            }
            if (this.isIdentificationViewOnly()) {
                this.setScreenViewOnly();
            }
            if (this.userData.restrictSupplier && !this.isFromUIConfig) {
                this.getDefaultContacts(this.cmRecord);
            }
            this.populateSupplierSiteCodes(lodash.get(this, "lookUpUIElementById.cmSupplier.isReadOnly", false));
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.partView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.referenceDocView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isIdentificationViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || this.cmRecord.cmStatus != 'NEW';
    }

    getCmRecordForIdentification() {
        let promise = Promise.resolve();
        if (this.cmsn) {
            let params = {
                "cmsn":         this.cmsn,
                "businessUnit": this.userData.businessUnit
            };
            promise = this.getCmData(params).then(data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.cmRecord ) {
                    this.domain.setCmRecord(data.cmRecord);
                    this.domain.setCmType(data.cmType);
                    this.domain.getCmRecordAdditionalInfo(data.additionalInfo);
                    this.setCmDataInScreen(data);
                    this.cmRecord = angular.copy(this.domain.getCmRecord());
                }
            });
        } else {
            this.cmRecord = angular.copy(this.domain.getCmRecord() ? this.domain.getCmRecord() : {});
        }
        return promise;
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.criticalView, this.partView, this.standardView, this.referenceDocView ];
    }

    /** Disable and enable field based on CM type */
    enableDisableField() {
        if (this.domain.getCmType()) {
            let uiElementsToEnableDisableFields = this.getUiElementsToCmTypeValidationFields();
            let uiElementsKey = Object.keys(uiElementsToEnableDisableFields);
            uiElementsKey.forEach(elementId => {
                let lockAndValidationField = uiElementsToEnableDisableFields[elementId];
                let lockFieldValue = this.domain.getCmType()[lockAndValidationField.lockField];
                let validateFieldValue = this.domain.getCmType()[lockAndValidationField.validationField] ?
                    this.domain.getCmType()[lockAndValidationField.validationField] : "O";
                let requiredFieldValue = this.domain.getCmType()[lockAndValidationField.requiredField];
                let forceRequiredValue = this.domain.getCmType()[lockAndValidationField.forceRequiredField];

                this.setElementState(elementId, lockFieldValue, validateFieldValue, requiredFieldValue, forceRequiredValue);
            });
        }
    }

    setElementState(element, readOnlyValue, validateValue, isRequired, forceRequired) {
        let uiElement = this.lookUpUIElementById[element];
        if (!uiElement) {
            return;
        }
        uiElement.isReadOnly = this.isTrueValue(readOnlyValue) || this.readOnlyBasedOnSupplier(element);
        uiElement.validationType = validateValue;
        uiElement.isRequired = (validateValue == 'V' || this.isTrueValue(isRequired) || this.isTrueValue(forceRequired));
        uiElement.isLocked = this.isTrueValue(readOnlyValue);
        uiElement.forceRequired = this.isTrueValue(forceRequired);
    }

    setElementReadOnlyBasedOnOtherFactors(uiElement) {
        if (uiElement.id == "cmSupplier" || uiElement.id == "siteCode") {
            uiElement.isReadOnly = this.userData.restrictSupplier ? true : uiElement.isReadOnly;
        }
    }

    readOnlyBasedOnSupplier(element) {
        if (!this.domain.supplierRestrictionObj.supplierRestricted) {
            return false;
        }
        let supplierFieldId = [ "cmSupplier" ];
        let disableWhenSupRestricted = [ "siteCode", "cmContract", "cmProject", "customerNumber" ];
        if ((supplierFieldId.includes(element) && !this.domain.supplierRestrictionObj.hasMultipleSupplier)
            || disableWhenSupRestricted.includes(element) ) {
            return true;
        }
        return false;
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    activateTypeCodeSetup() {
        super.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent() {
        super.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateCmType);
    }

    updateCmType(scope) {
        let self = scope;
        if (self.isWebAdminAndFromUiConfig()) {
            self.updateCustomElementsValidations(self);
            self.cmTypeDomain.recordEdited = true;
            self.cmTypeDomain.saveDataDisable = false;
            let uiElementsToCmTypeValidationFields = self.getUiElementsToCmTypeValidationFields();
            let uiElementsForValidation = Object.keys(uiElementsToCmTypeValidationFields);
            uiElementsForValidation.forEach(elementId => {
                let validationFields = uiElementsToCmTypeValidationFields[elementId];
                if (validationFields.lockField) {
                    self.domain.getCmType()[validationFields.lockField] = self.lookUpUIElementById[elementId].isLocked ? "T" : "F";
                }
                if (validationFields.validationField) {
                    self.domain.getCmType()[validationFields.validationField] = self.lookUpUIElementById[elementId].validationType;
                }
                if (validationFields.forceRequiredField) {
                    self.domain.getCmType()[validationFields.forceRequiredField] = self.lookUpUIElementById[elementId].forceRequired;
                }
            });
            self.setIsRequiredBasedOnPoNumber(self);
        }
    }

    setIsRequiredBasedOnPoNumber(self) {
        self.lookUpUIElementById.cmPo.isRequired = self.domain.getCmType().poNumberValidate == 'V';
        self.lookUpUIElementById.cmLn.isRequired = self.domain.getCmType().poNumberValidate == 'V';
        self.lookUpUIElementById.releaseNum.isRequired = self.domain.getCmType().poNumberValidate == 'V';
    }

    loadUILayout() {
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getCmType()) && this.domain.getCmType().typeRev) {
            return this.loadCustomElements(this.isIdentificationViewOnly()).then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getCmType().type,
                    "typeRev":      this.domain.getCmType().typeRev,
                    "businessUnit": this.userData.businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && angular.isString(result.layoutObject)) {
                        let uiLayoutObj = angular.fromJson(result.layoutObject);
                        this.domain.uiLayout = result;
                        if (uiLayoutObj) {
                            $log.info("Loading custom layout from server");
                            this.processUILayoutString(uiLayoutObj);
                        }
                    } else {
                        if (result && result.message) {
                            $log.warn("Error from server on uiLoad: ", result.message);
                        }
                    }
                });
            });
        }
        return Promise.resolve();
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.partView, uiLayoutObj.criticalView, uiLayoutObj.standardView, uiLayoutObj.referenceDocView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.adminDrawerView, this.partView, this.criticalView, this.standardView, this.referenceDocView ]);
        let viewList = [ 'adminDrawerView', 'partView', 'criticalView', 'standardView', 'referenceDocView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName, uiLayoutObj, allSavedElements, allDefaultElements) {
        if (uiLayoutObj[viewName]) {
            this[viewName] = super.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
    }

    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let partView = this.getViewWithoutDataSources(this.partView);
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let referenceDocView = this.getViewWithoutDataSources(this.referenceDocView);
        let uiLayout = { "adminDrawerView": adminDrawerView, "partView": partView, "criticalView": criticalView, "standardView": standardView, "referenceDocView": referenceDocView };
        let uiLayoutString = angular.toJson(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getCmType().type,
            "typeRev":      this.domain.getCmType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getSortableOptionsProperties(viewName) {
        return {
            "connectWith": '#CMIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this[viewName].map(function (i) {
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
                    this.updateCmType(this);
                }
                this.updating = false;
            }
        };
    }

    disableSortableOptions() {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsCriticalView = {
            "disabled": true
        };
        this.sortableOptionsPartView = {
            "disabled": true
        };
        this.sortableOptionsStandardView = {
            "disabled": true
        };
        this.sortableOptionsReferenceDocView = {
            "disabled": true
        };
    }

    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties('criticalView');
        this.sortableOptionsPartView = this.getSortableOptionsProperties('partView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        this.sortableOptionsReferenceDocView = this.getSortableOptionsProperties('referenceDocView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeCmIdentificationFields() {
        this.getCmRecordForIdentification().then(()=>{
            if (this.domain.isCmCreating) {
                this.setDefaultValues();
            }
            this.initializeUILayout();
        });
    }

    setDefaultValues() {
        if (this.domain.isCmCreating) {
            this.dataService.getCurrentDBTime()
                .then(result => result.data)
                .then(data => {
                    if (data.currentDate) {
                        this.cmRecord.cmDateCreat = this.frmtDateToDate(data.currentDate);
                    }
                });
            this.cmRecord.cmInspector = this.userData.loginId;
            this.cmRecord.releaseNum = 0;
        }
    }

    getReadOnlyCmRecordOnThisScreen() {
        return angular.copy(this.cmRecord);
    }

    saveData(userAcceptedAllWarnings) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let cmRecordParams = {
            "cmRecord":                this.getReadOnlyCmRecordOnThisScreen(),
            "isCreating":              this.domain.isCmCreating,
            "isUpdating":              this.domain.isCmUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "screenName":              this.name
        };
        this.formatDatesToString(cmRecordParams.cmRecord);

        this.changeManagementService.saveOrUpdateCmRecord(cmRecordParams).then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.saveDataCompleted(data.cmData, data.cmListRow, cmRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.cmRecord = angular.copy(this.domain.getCmRecord());
                this.saveCustomElementsData(this.domain.getCmRecord())
                    .then(() => {
                        if (cmRecordParams.isCreating) {
                            this.navigateToProcessing();
                        } else {
                            this.initializeUILayout();
                        }
                    });
            }
        });
    }

    validateRequiredCustomFields() {
        let viewList = [ 'criticalView', 'partView', 'standardView', 'referenceDocView' ];
        return super.validateRequiredCustomFields(viewList);
    }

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

    populateSupplierSiteCodes(supplierIsReadOnly) {
        if (this.cmRecord) {
            this.cmRecord.supplierList = [];
            this.cmRecord.siteCodeList = [];
            if (this.userData.suppliers ) {
                this.cmRecord.supplierList = lodash.cloneDeep(this.userData.suppliers);
                if (supplierIsReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.cmRecord.supplierList.length == 1 && this.isNullOrEmptyZeroAsNotNull(this.cmRecord.cmSupplier)) {
                        this.cmRecord.cmSupplier = this.cmRecord.supplierList[0];
                        this.lookUpUIElementById.cmSupplier.isReadOnly = true;
                    } else if (this.cmRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1
                                    && this.isNullOrEmptyZeroAsNotNull(this.cmRecord.cmSupplier)) {
                        this.cmRecord.cmSupplier = this.userData.restrictSupplier;
                    }
                }
            }
            this.cmRecord.supplierList.sort();
            this.updateSiteCode(lodash.get(this, "lookUpUIElementById.siteCode.isReadOnly", false));
        }
    }

    updateSiteCode(siteCodeReadOnly) {
        if (this.cmRecord) {
            if (this.userData.restrictSupplier && this.isNullOrEmptyZeroAsNotNull(this.cmRecord.siteCode)) {
                this.cmRecord.siteCodeList = [];
                let cmSupplier = this.cmRecord.cmSupplier;
                this.cmRecord.siteCodeList = angular.copy(this.userData.supplierSiteCodeMap[cmSupplier]);
                if (siteCodeReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.cmRecord.supplierList.length == 1 && this.cmRecord.siteCodeList.length == 1) {
                        this.cmRecord.siteCode = this.cmRecord.siteCodeList[0];
                        this.lookUpUIElementById.siteCode.isReadOnly = true;
                    } else if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                        //Auto select default site code if there is multiple available in list
                        this.cmRecord.siteCode = this.userData.restrictSupplierSite;
                    }
                }
                //Clear the sitecode on supplier number change
                if (this.cmRecord.siteCodeList && this.cmRecord.siteCode && this.cmRecord.siteCodeList.indexOf(this.cmRecord.siteCode) < 0) {
                    this.cmRecord.siteCode = "";
                }
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.cmRecord && this.cmRecord.cmSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.cmRecord.cmSupplier
            };
            this.dataService.getSupplierName(params)
                .then(result => result.data)
                .then(data => {
                    this.cmRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                    if (this.cmRecord.siteCodeList && this.cmRecord.siteCode && this.cmRecord.siteCodeList.indexOf(this.cmRecord.siteCode) < 0) {
                        this.cmRecord.siteCode = "";
                    }
                });
        }
    }

    openPoNumberFindForm() {
        this.findFormLoaded.poNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#poNumberQuery').modal('show');
            openPoNumberFindForm(this, true);
        }, 0);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        if (this.cmRecord) {
            this.cmRecord.cmPo = selectedRow[0].poNumber;
            this.cmRecord.cmLn = selectedRow[0].poLine;
            this.cmRecord.releaseNum = selectedRow[0].releaseNum;
            this.cmRecord.cmPn = selectedRow[0].partNumber;
            this.loadPartNumberDetails(this.cmRecord.cmPn);
            // this.updateSiteCode();
            this.dataModified();
            this.focusId = "cmPo";
            this.doFocus();
        }
    }
    openSupPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => {
            this.focusId = 'cmSupPn';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.cmRecord.cmPn, this.identScope);
        }, 0);
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => {
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.cmRecord.cmPn);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        if (this.cmRecord) {
            if (this.focusId == 'cmSupPn') {
                this.cmRecord.cmSupPn = selectedRow.supplierPartNumber;
                this.dataModified();
                this.focusId = "cmSupPn";
                this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                this.cmRecord.mfgPartNumber = selectedRow.mfgPartNumber;
                this.dataModified();
                this.focusId = "mfgPartNumber";
                this.doFocus();
            }
        }
    }

    openPartNumberFindForm() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.partInfoFromItemMaster(selectedRow[0]);
        }
        this.dataModified();
        this.focusId = "cmPn";
        this.doFocus();
    }

    partInfoFromItemMaster(rec) {
        if (this.cmRecord) {
            this.cmRecord.cmPn = rec.partNumber;
            this.cmRecord.partDescription = rec.partDesc;
            this.cmRecord.cmPnRev = rec.partRevision;
            this.cmRecord.cmCommodity = rec.commRefNum;
            this.cmRecord.cmModelNumber = rec.modelNumber;
            this.cmRecord.cmPartCriticality = rec.partCriticalityCode;
            this.cmRecord.cmMslLevel = rec.mslLevel;
            this.cmRecord.productGroup = rec.prodGroup;
            this.cmRecord.productSubgroup = rec.productSubgroup;
            this.cmRecord.cmDrawNum = rec.drawingNumber;
            this.cmRecord.cmDrawRev =  ""; //Clear drawing revision when drawing number changes
            this.cmRecord.planner = rec.partPlanner;
            this.cmRecord.cmBuyer = rec.partBuyer;
        }
    }

    openProductGroupFindForm() {
        this.findFormLoaded.productGroup = true;
        setTimeout(() => {
            angular.element('#productGroupQuery').modal('show');
            openProductGroupFindForm(this);
        }, 0);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (this.cmRecord) {
            this.cmRecord.productGroup = selectedRow[0].productGroup;
            this.dataModified();
            this.focusId = "productGroup";
            this.doFocus();
        }
    }

    openProductSubGroupFindForm() {
        this.findFormLoaded.productSubGroup = true;
        setTimeout(() => {
            angular.element('#productSubGroupQuery').modal('show');
            openProductSubGroupFindForm(this);
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        if (this.cmRecord) {
            this.cmRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.dataModified();
            this.focusId = "productSubgroup";
            this.doFocus();
        }
    }
    openContractFindForm() {
        this.findFormLoaded.contract = true;
        setTimeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        if (this.cmRecord) {
            this.cmRecord.cmContract = selectedRow[0].contract;
            if (selectedRow[0].project) {
                this.cmRecord.cmProject = selectedRow[0].project;
            }
            this.dataModified();
            this.focusId = "cmContract";
            this.doFocus();
        }
    }

    projectFindForm() {
        this.findFormLoaded.project = true;
        setTimeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }

    projectFindFormGridClickOK(projectRowData) {
        angular.element('#projectQuery').modal('hide');
        this.cmRecord.cmProject = projectRowData[0].project;
        this.populateProjectRelatedFields(projectRowData[0]);
    }

    lookUpProject() {
        let project = lodash.get(this, "cmRecord.cmProject", null);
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

    populateProjectRelatedFields(projectRowData) {
        if (this.cmRecord) {
            this.cmRecord.cmPriority = projectRowData.priorityRating;
            this.cmRecord.cmProjectDesc =  projectRowData.projectDesc;
            if (projectRowData.contract) {
                this.cmRecord.cmContract = projectRowData.contract;
            }
            this.dataModified();
        }
    }

    openProgramFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "CM";
        findFormParams.useContractToProgram = "F";
        findFormParams.contract = "";
        findFormParams.useProjectToProgram = "F";
        findFormParams.project = this.cmRecord.cmProject ? this.cmRecord.cmProject : '';
        this.findFormLoaded.program = true;
        setTimeout(() => {
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, findFormParams);
        }, 0);
    }

    programFindFormGridClickOK(programRowData) {
        angular.element('#programQuery').modal('hide');
        if (this.cmRecord) {
            this.cmRecord.cmProgramcode = programRowData[0].programCode;
            this.dataModified();
            this.focusId = "cmProgramcode";
            this.doFocus();
        }
    }

    openCustomerFindForm() {
        this.findFormLoaded.customer = true;
        setTimeout(() => {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        if (this.cmRecord) {
            this.cmRecord.customerNumber = selectedRow[0].customer;
            this.dataModified();
            this.focusId = "customerNumber";
            this.doFocus();
        }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    openLoginIdFindForm() {
        this.findFormLoaded.workSupervisor = true;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.findFormLoaded.workSupervisor) {
            this.cmRecord.workSupervisor = rows[0].loginId;
            this.findFormLoaded.workSupervisor = false;
        } else if (this.findFormLoaded.owner) {
            this.cmRecord.owner = rows[0].loginId;
            this.findFormLoaded.owner = false;
            this.isOwnerValid = true;
        }
        this.dataModified();
    }

    loadPartNumberDetails(partNumber) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.partInfoFromItemMaster(data.data.itemMaster);
                }
            });
        }
    }

    openSupplierFindForm() {
        this.findFormLoaded.supplier = true;
        setTimeout(() => {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (this.cmRecord) {
            this.cmRecord.cmSupplier = supplierRowData.supplierNumber;
            this.cmRecord.siteCode = supplierRowData.siteCode;
            this.updateSiteCode(false);
            this.focusId = "cmSupplier";
            this.doFocus();
            this.dataModified();
        }
    }

    lookupPartNumber () {
        if (this.cmRecord && this.cmRecord.cmPn) {
            let params = {
                "partNumber":   this.cmRecord.cmPn,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params)
                .then(result =>  result.data)
                .then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else  if (data.itemMaster) {
                        this.partInfoFromItemMaster(data.itemMaster);
                    }
                    this.dataModified();
                });
        } else {
            this.partInfoFromItemMaster({});
        }
    }

    drilldownSupervisor() {
        if (this.cmRecord) {
            this.viewInfoDrilldown(this.cmRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    drilldownBuyer() {
        this.viewInfoDrilldown(this.cmRecord.cmBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.cmRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.cmRecord.cmSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.cmRecord.siteCode);
    }

    partNumberDrillDownOpen() {
        this.viewInfoDrilldown(this.cmRecord.cmPn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    ownerDrillDownOpen() {
        this.viewInfoDrilldown(this.cmRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    //Author
    drilldownCmInspector() {
        this.findFormLoaded.infoDrillDown = true;
        this.viewInfoDrilldown(this.cmRecord.cmInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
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

    makeCmTypeValidationFieldsObject(lockField, validationField, requiredField, forceRequiredField) {
        return { lockField, validationField, requiredField, forceRequiredField };
    }

    getUiElementsToCmTypeValidationFields() {
        return {
            "cmSummary":      this.makeCmTypeValidationFieldsObject(null, null, null, "forceCmSummary"),
            "cmPo":           this.makeCmTypeValidationFieldsObject("lockPoFld", "poNumberValidate", null),
            "cmLn":           this.makeCmTypeValidationFieldsObject("lockPoLineFld", null, null),
            "cmSupplier":     this.makeCmTypeValidationFieldsObject("lockSupplierFld", "snValidate", null),
            "siteCode":       this.makeCmTypeValidationFieldsObject("lockSiteCode", null, null),
            "cmPn":           this.makeCmTypeValidationFieldsObject("lockPnFld", "pnValidate", null),
            "cmContract":     this.makeCmTypeValidationFieldsObject("lockContractFld", "contractValidate", null),
            "cmProject":      this.makeCmTypeValidationFieldsObject("lockProjectFld", "projectValidate", null),
            "cmProgramcode":  this.makeCmTypeValidationFieldsObject("lockProgramFld", "programValidate", null),
            "planner":        this.makeCmTypeValidationFieldsObject("lockPlannerFld", null, null),
            "cmBuyer":        this.makeCmTypeValidationFieldsObject("lockBuyerFld", null, null),
            "customerNumber": this.makeCmTypeValidationFieldsObject("lockCustomerNumber", "customerNumberValidate", null)
        };
    }

    defaultUiFields() {
        this.adminDrawerView = [
            {
                "id":                      "cmProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmProjectDesc",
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
                "id":                      "cmSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "maxlength":               '255',
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmSummary",
                "ngChangeEventName":       "dataModified",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isSummaryElement":        true,
                "helpdoc_key":             "SUMMARY"
            },
            {
                "id":                      "cmPo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmPo",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openPoNumberFindForm",
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "cmLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmLn",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_LINE_NUMBER",
                "integerLen":              10,
                "floatLen":                0
            },
            {
                "id":                      "releaseNum",
                "elementType":             "number",
                "displayLabelID":          "RELEASE_NUM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "releaseNum",
                "ngChangeEventName":       "dataModified",
                "minimum":                 0,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER",
                "numMaxValue":             9999999999,
                "numMinValue":             0
            },
            {
                "id":                      "cmSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmSupPn",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openSupPartFindForm",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                      "cmSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmSupplier",
                "dropdownselection":       "supplierList",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openSupplierFindForm",
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEventName": "supplierDrillDownOpen",
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "siteCode",
                "dropdownselection":       "siteCodeList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "cmDateCreat",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmDateCreat",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MFG_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "mfgPartNumber",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openMfgPartFindForm",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MANUFACTURING_PART_NUMBER"
            }
        ];
        this.partView = [
            {
                "id":                      "cmPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmPn",
                "ngClickEventName":        "openPartNumberFindForm",
                "ngChangeEventName":       "dataModified",
                "ngBlurEventName":         "lookupPartNumber",
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEventName": "partNumberDrillDownOpen",
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                      "partDescription",
                "elementType":             "input",
                "displayLabelID":          "PART_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "partDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "cmPnRev",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmPnRev",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "cmCommodity",
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmCommodity",
                "maxlength":               81,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "cmModelNumber",
                "elementType":             "input",
                "displayLabelID":          "END_USE_PART_MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmModelNumber",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id":                      "cmPartCriticality",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmPartCriticality",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_CRITICALITY"
            },
            {
                "id":                      "cmMslLevel",
                "elementType":             "input",
                "displayLabelID":          "MOISTURE_SENSITIVITY_LEVEL",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmMslLevel",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MOISTURE_SENSITIVITY_LVL"
            },
            {
                "id":                      "productGroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_GROUP",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "cmRecord",
                "bindValue":               "productGroup",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openProductGroupFindForm",
                "maxlength":               16,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRODUCT_GROUP"
            },
            {
                "id":                      "productSubgroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_SUB_GROUP",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "cmRecord",
                "bindValue":               "productSubgroup",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openProductSubGroupFindForm",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRODUCT_SUB_GROUP"
            },
            {
                "id":                      "alternate",
                "elementType":             "input",
                "displayLabelID":          "ALTERNATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "alternate",
                "ngChangeEventName":       "dataModified",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ALTERNATE"
            }
        ];
        this.standardView = [
            {
                "id":                      "cmContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmContract",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openContractFindForm",
                "maxlength":               130,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "cmProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmProject",
                "ngClickEventName":        "projectFindForm",
                "ngBlurEventName":         "lookUpProject",
                "ngChangeEventName":       "dataModified",
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "cmPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmPriority",
                "ngChangeEventName":       "dataModified",
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "cmProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmProgramcode",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openProgramFindForm",
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "cmDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmDrawNum",
                "ngChangeEventName":       "dataModified",
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_NUMBER"
            },
            {
                "id":                      "cmDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmDrawRev",
                "ngChangeEventName":       "dataModified",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_REVISION"
            },
            {
                "id":                      "planner",
                "elementType":             "input",
                "displayLabelID":          "PLANNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "planner",
                "ngChangeEventName":       "dataModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownPlanner",
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLANNER"
            },
            {
                "id":                      "cmBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmBuyer",
                "ngChangeEventName":       "dataModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownBuyer",
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "BUYER"
            },
            {
                "id":                      "cmInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0006.07
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmInspector",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownCmInspector",
                "ngChangeEventName":       "dataModified",
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "AUTHOR"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "whoModified",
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
                "id":                      "dateModified",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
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
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "customerNumber",
                "ngClickEventName":        "openCustomerFindForm",
                "ngChangeEventName":       "dataModified",
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                      "salesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUM",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "salesOrderNumber",
                "ngChangeEventName":       "dataModified",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SALES_ORDER_NUMBER"
            },
            {
                "id":                      "salesOrderLineNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_LINE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEventName":       "dataModified",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             'SALES_ORDER_LINE_ITEM'
            }
        ];
        this.referenceDocView = [
            {
                "id":                      "planNumber",
                "elementType":             "number",
                "displayLabelID":          "PLAN_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "planNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLAN_NUMBER",
                "integerLen":              10,
                "floatLen":                0
            },
            {
                "id":                      "planRevision",
                "elementType":             "number",
                "displayLabelID":          "PLAN_REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "planRevision",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLAN_REVISION",
                "integerLen":              10,
                "floatLen":                0
            },
            {
                "id":                      "refDocModuleCode",
                "elementType":             "input",
                "displayLabelID":          "MODULE_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "refDocModuleCode",
                "ngChangeEventName":       "dataModified",
                "maxlength":               3,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MODULE_CODE"
            },
            {
                "id":                      "refDocSequence",
                "elementType":             "input",
                "displayLabelID":          "SEQUENCE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "refDocSequence",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER",
                "integerLen":              10,
                "floatLen":                0
            },
            {
                "id":                      "refDocRevision",
                "elementType":             "input",
                "displayLabelID":          "REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "refDocRevision",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISION",
                "integerLen":              10,
                "floatLen":                0
            },
        ];
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.criticalView);
            this.disableValidationIcons(this.partView);
            this.disableValidationIcons(this.standardView);
            this.disableValidationIcons(this.referenceDocView);
        }
        if (this.isFromUIConfig && this.cmTypeDomain) {
            [ ...this.adminDrawerView,
                ...this.criticalView,
                ...this.partView,
                ...this.standardView,
                ...this.referenceDocView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "cmTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }
}

export default ChangeManagementIdentificationController;
