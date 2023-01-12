// LINT_TAG A14CDF48FF9334C1E39FC755A904BABCC7CA76BEC59B84A0682FB93665E85782
'use strict';
import $log from 'hlog';
import RiskManagementController from '../riskManagement.controller';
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

class RskIdentificationController extends RiskManagementController {
    constructor(rskIdentificationService, dataService, $state, riskManagementDomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, rskTypeDomain, riskManagementService, notificationService) {
        super('rskIdentification', dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent.vm;
        this.compile = $compile;
        this.location = $location;
        this.rskIdentificationService = rskIdentificationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        this.stateName = $state.current.name;
        this.isFromUIConfig = false;
        let self = this;
        if (this.stateName.includes('rsktypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.rskRecord = {};
            this.rskTypeDomain = rskTypeDomain;
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
        }

        //if redirected from a ca-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("rsksn")) {
            let rsksn = url.searchParams.get("rsksn");
            if (rsksn) {
                this.rsksn = rsksn;
            }
        } else {
            this.rsksn = $stateParams.rsksn;
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "rskList tip:logout" );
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

        $scope.$on('RSK_TYPE_RECORD_CHANGED', (event, recordSaved) => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        $scope.$on('CANCEL_RSK_TYPE_CHANGES', () => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        $scope.$on(this.BROADCAST_MESSAGES.CREATE_RSK, () => {
            this.initializeRskIdentificationFields();
        });

        $scope.$on(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        $scope.$on(this.BROADCAST_MESSAGES.SAVE_RSK, () => {
            this.saveData();
        });

        $scope.$on(this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeRskIdentificationFields();
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.initializeRskIdentificationFields();

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("RSKIdentificationParentId", displayAdminPane);
        this.domain.currentTab = this.name;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "rskTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    initializeUILayout() {
        this.loadUILayout().then(() => {
            this.disableAllValidationIcons();
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.adminDrawerView);
            this.assignUILayoutDataSources(this.criticalView);
            this.assignUILayoutDataSources(this.partView);
            this.assignUILayoutDataSources(this.standardView);
            this.lookUpUIElementById = super.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            if (this.isFromUIConfig) {
                this.rskRecord = {};
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.rskRecord);
            }
            if (this.isIdentificationViewOnly()) {
                this.setScreenViewOnly();
            }
            if (this.userData.restrictSupplier && !this.isFromUIConfig) {
                this.getDefaultContacts(this.rskRecord);
            }
            this.populateSupplierSiteCodes(lodash.get(this, "lookUpUIElementById.rskSupplier.isReadOnly", false));
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.partView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isIdentificationViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || this.rskRecord.rskStatus != 'NEW';
    }

    getRskRecordForIdentification() {
        let promise = Promise.resolve();
        if (this.rsksn) {
            let params = {
                "rsksn":        this.rsksn,
                "businessUnit": this.userData.businessUnit
            };
            promise = this.getRskData(params).then(data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.rskRecord ) {
                    this.domain.setRskRecord(data.rskRecord);
                    this.domain.setRskType(data.rskType);
                    this.domain.getRskRecordAdditionalInfo(data.additionalInfo);
                    this.setRskDataInScreen(data);
                    this.getPotentialAreasOfImpactList();
                    this.rskRecord = angular.copy(this.domain.getRskRecord());
                }
            });
        } else {
            this.rskRecord = angular.copy(this.domain.getRskRecord() ? this.domain.getRskRecord() : {});
        }
        return promise;
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.criticalView, this.partView, this.standardView ];
    }

    /** Disable and enable field based on RSK type */
    enableDisableField() {
        if (this.domain.getRskType()) {
            let uiElementsToEnableDisableFields = this.getUiElementsToRskTypeValidationFields();
            let uiElementsKey = Object.keys(uiElementsToEnableDisableFields);
            uiElementsKey.forEach(elementId => {
                let lockAndValidationField = uiElementsToEnableDisableFields[elementId];
                let lockFieldValue = this.domain.getRskType()[lockAndValidationField.lockField];
                let validateFieldValue = this.domain.getRskType()[lockAndValidationField.validationField] ?
                    this.domain.getRskType()[lockAndValidationField.validationField] : "O";
                let requiredFieldValue = this.domain.getRskType()[lockAndValidationField.requiredField];
                let forceRequiredValue = this.domain.getRskType()[lockAndValidationField.forceRequiredField];

                this.setElementState(elementId, lockFieldValue, validateFieldValue, requiredFieldValue, forceRequiredValue);
            });
        }
    }

    isTrueValue(value) {
        if (value == 'T') {
            return true;
        }
        if (value == 'F') {
            return false;
        }
        return value;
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

    readOnlyBasedOnSupplier(element) {
        if (!this.domain.supplierRestrictionObj.supplierRestricted) {
            return false;
        }
        let supplierFieldId = [ "rskSupplier" ];
        let disableWhenSupRestricted = [ "siteCode", "rskContract", "rskProject", "customerNumber" ];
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
        super.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateRskType);
    }

    updateRskType(scope) {
        let self = scope;
        if (self.isWebAdminAndFromUiConfig() && (self.rskTypeDomain && !self.rskTypeDomain.isFieldReadOnly)) {
            self.updateCustomElementsValidations(self);
            self.rskTypeDomain.recordEdited = true;
            self.rskTypeDomain.saveDataDisable = false;
            self.setValidationTypeBasedOnPoNumber(self);
            let uiElementsToRskTypeValidationFields = self.getUiElementsToRskTypeValidationFields();
            let uiElementsForValidation = Object.keys(uiElementsToRskTypeValidationFields);
            uiElementsForValidation.forEach(elementId => {
                let validationFields = uiElementsToRskTypeValidationFields[elementId];
                if (validationFields.lockField) {
                    self.domain.getRskType()[validationFields.lockField] = self.lookUpUIElementById[elementId].isLocked ? "T" : "F";
                }
                if (validationFields.validationField) {
                    self.domain.getRskType()[validationFields.validationField] = self.lookUpUIElementById[elementId].validationType;
                }
                if (validationFields.forceRequiredField) {
                    self.domain.getRskType()[validationFields.forceRequiredField] = self.lookUpUIElementById[elementId].forceRequired;
                }
            });
            self.setIsRequiredBasedOnPoNumber(self);
        }
    }

    setValidationTypeBasedOnPoNumber (self) {
        self.lookUpUIElementById['rskLn'].validationType = self.lookUpUIElementById['rskPo'].validationType;
    }

    setIsRequiredBasedOnPoNumber(self) {
        self.lookUpUIElementById.rskPo.isRequired = self.domain.getRskType().poNumberValidate == 'V';
        self.lookUpUIElementById.rskLn.isRequired = self.domain.getRskType().poNumberValidate == 'V';
        self.lookUpUIElementById.releaseNum.isRequired = self.domain.getRskType().poNumberValidate == 'V';
    }

    loadUILayout() {
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getRskType()) && this.domain.getRskType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getRskType().type,
                    "typeRev":      this.domain.getRskType().typeRev,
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
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.partView, uiLayoutObj.criticalView, uiLayoutObj.standardView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.adminDrawerView, this.partView, this.criticalView, this.standardView ]);
        let viewList = [ 'adminDrawerView', 'partView', 'criticalView', 'standardView' ];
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
        let uiLayout = { "adminDrawerView": adminDrawerView, "partView": partView, "criticalView": criticalView, "standardView": standardView };
        let uiLayoutString = angular.toJson(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getRskType().type,
            "typeRev":      this.domain.getRskType().typeRev,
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
            "connectWith": '#RSKIdentificationParentId .tipitem',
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
                    this.updateRskType(this);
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
    }

    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties('criticalView');
        this.sortableOptionsPartView = this.getSortableOptionsProperties('partView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.rskTypeDomain && this.rskTypeDomain.isFieldReadOnly)) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeRskIdentificationFields() {
        this.getRskRecordForIdentification().then(()=>{
            if (this.domain.isRskCreating) {
                this.setDefaultValues();
            }
            this.initializeUILayout();
        });
    }

    setDefaultValues() {
        if (this.domain.isRskCreating) {
            this.dataService.getCurrentDBTime()
                .then(result => result.data)
                .then(data => {
                    if (data.currentDate) {
                        this.rskRecord.rskDateCreat = this.frmtDateToDate(data.currentDate);
                    }
                });
            this.rskRecord.rskInspector = this.userData.loginId;
            this.rskRecord.releaseNum = 0;
        }
    }

    getReadOnlyRskRecordOnThisScreen() {
        return angular.copy(this.rskRecord);
    }

    saveData(userAcceptedAllWarnings) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let rskRecordParams = {
            "rskRecord":               this.getReadOnlyRskRecordOnThisScreen(),
            "isCreating":              this.domain.isRskCreating,
            "isUpdating":              this.domain.isRskUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "screenName":              this.name
        };
        this.formatDatesToString(rskRecordParams.rskRecord);

        this.riskManagementService.saveOrUpdateRskRecord(rskRecordParams).then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.saveDataCompleted(data.rskData, data.rskListRow, rskRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.rskRecord = angular.copy(this.domain.getRskRecord());
                this.saveCustomElementsData(this.domain.getRskRecord())
                    .then(() => {
                        if (rskRecordParams.isCreating) {
                            this.navigateToProcessing();
                        } else {
                            this.initializeUILayout();
                        }
                    });
            }
        });
    }

    validateRequiredCustomFields() {
        let viewList = [ 'criticalView', 'partView', 'standardView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    handleValidationErrors(message) {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage, true).then(accept => {
            if (accept) {
                this.saveData(accept);
            } else {
                this.doFocus();
            }
        });
    }

    populateSupplierSiteCodes(supplierIsReadOnly) {
        if (this.rskRecord) {
            this.rskRecord.supplierList = [];
            this.rskRecord.siteCodeList = [];
            if (this.userData.suppliers ) {
                this.rskRecord.supplierList = lodash.cloneDeep(this.userData.suppliers);
                if (supplierIsReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.rskRecord.supplierList.length == 1 && this.isNullOrEmptyZeroAsNotNull(this.rskRecord.rskSupplier)) {
                        this.rskRecord.rskSupplier = this.rskRecord.supplierList[0];
                        this.lookUpUIElementById.rskSupplier.isReadOnly = true;
                    } else if (this.rskRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1 && this.isNullOrEmptyZeroAsNotNull(this.rskRecord.rskSupplier)) {
                        this.rskRecord.rskSupplier = this.userData.restrictSupplier;
                    }
                }
            }
            this.rskRecord.supplierList.sort();
            this.updateSiteCode(lodash.get(this, "lookUpUIElementById.siteCode.isReadOnly", false));
        }
    }

    supplierBlurred () {
        this.updateSiteCode(lodash.get(this, "lookUpUIElementById.siteCode.isReadOnly", false));
    }

    updateSiteCode(siteCodeReadOnly) {
        if (this.rskRecord) {
            if (this.userData.restrictSupplier && this.isNullOrEmptyZeroAsNotNull(this.rskRecord.siteCode)) {
                this.rskRecord.siteCodeList = [];
                let rskSupplier = this.rskRecord.rskSupplier;
                this.rskRecord.siteCodeList = angular.copy(this.userData.supplierSiteCodeMap[rskSupplier]);
                if (siteCodeReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.rskRecord.supplierList.length == 1 && this.rskRecord.siteCodeList.length == 1) {
                        this.rskRecord.siteCode = this.rskRecord.siteCodeList[0];
                        this.lookUpUIElementById.siteCode.isReadOnly = true;
                    } else if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                        //Auto select default site code if there is multiple available in list
                        this.rskRecord.siteCode = this.userData.restrictSupplierSite;
                    }
                }
                //Clear the sitecode on supplier number change
                if (this.rskRecord.siteCodeList && this.rskRecord.siteCode && this.rskRecord.siteCodeList.indexOf(this.rskRecord.siteCode) < 0) {
                    this.rskRecord.siteCode = "";
                }
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.rskRecord && this.rskRecord.rskSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.rskRecord.rskSupplier
            };
            this.dataService.getSupplierName(params)
                .then(result => result.data)
                .then(data => {
                    this.rskRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                    if (this.rskRecord.siteCodeList && this.rskRecord.siteCode && this.rskRecord.siteCodeList.indexOf(this.rskRecord.siteCode) < 0) {
                        this.rskRecord.siteCode = "";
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
        if (this.rskRecord) {
            this.rskRecord.rskPo = selectedRow[0].poNumber;
            this.rskRecord.rskLn = selectedRow[0].poLine;
            this.rskRecord.releaseNum = selectedRow[0].releaseNum;
            this.rskRecord.rskPn = selectedRow[0].partNumber;
            this.loadPartNumberDetails(this.rskRecord.rskPn);
            // this.updateSiteCode();
            this.dataModified();
            this.focusId = "rskPo";
            this.doFocus();
        }
    }
    openSupPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => {
            this.focusId = 'rskSupPn';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.rskRecord.rskPn, this.identScope);
        }, 0);
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => {
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.rskRecord.rskPn);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        if (this.rskRecord) {
            if (this.focusId == 'rskSupPn') {
                this.rskRecord.rskSupPn = selectedRow.supplierPartNumber;
                this.dataModified();
                this.focusId = "rskSupPn";
                this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                this.rskRecord.mfgPartNumber = selectedRow.mfgPartNumber;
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
        this.focusId = "rskPn";
        this.doFocus();
    }

    partInfoFromItemMaster(rec) {
        if (this.rskRecord) {
            this.rskRecord.rskPn = rec.partNumber;
            this.rskRecord.partDescription = rec.partDesc;
            this.rskRecord.rskPnRev = rec.partRevision;
            this.rskRecord.rskCommodity = rec.commRefNum;
            this.rskRecord.rskModelNumber = rec.modelNumber;
            this.rskRecord.rskPartCriticality = rec.partCriticalityCode;
            this.rskRecord.rskMslLevel = rec.mslLevel;
            this.rskRecord.productGroup = rec.prodGroup;
            this.rskRecord.productSubgroup = rec.productSubgroup;
            this.rskRecord.rskDrawNum = rec.drawingNumber;
            this.rskRecord.planner = rec.partPlanner;
            this.rskRecord.rskBuyer = rec.partBuyer;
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
        if (this.rskRecord) {
            this.rskRecord.productGroup = selectedRow[0].productGroup;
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
        if (this.rskRecord) {
            this.rskRecord.productSubgroup = selectedRow[0].productSubgroup;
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
        if (this.rskRecord) {
            this.rskRecord.rskContract = selectedRow[0].contract;
            if (selectedRow[0].project) {
                this.rskRecord.rskProject = selectedRow[0].project;
            }
            this.dataModified();
            this.focusId = "rskContract";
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
        if (this.rskRecord) {
            this.rskRecord.rskProject = projectRowData[0].project;
            this.rskRecord.rskProjectDesc = projectRowData[0].projectDesc;
            this.rskRecord.rskPriority = projectRowData[0].priorityRating;
            if (projectRowData[0].contract) {
                this.rskRecord.rskContract = projectRowData[0].contract;
            }
            this.dataModified();
            this.focusId = "rskProject";
            this.doFocus();
        }
    }

    getProjectData() {
        if (!this.isNullOrEmpty(this.rskRecord.rskProject)) {
            let params = {
                "project":      this.rskRecord.rskProject,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.rskRecord.rskContract = projectList[0].contract;
                        }
                        this.rskRecord.rskProjectDesc = projectList[0].projectDesc;
                        this.rskRecord.rskPriority = projectList[0].priorityRating;
                    } else {
                        this.rskRecord.rskContract = '';
                        this.rskRecord.rskProjectDesc = '';
                        this.rskRecord.rskPriority = '';
                    }
                }
            });
        }
    }

    openProgramFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "RSK";
        findFormParams.useContractToProgram = "F";
        findFormParams.contract = "";
        findFormParams.useProjectToProgram = "F";
        findFormParams.project = this.rskRecord.rskProject ? this.rskRecord.rskProject : '';
        this.findFormLoaded.program = true;
        setTimeout(() => {
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, findFormParams);
        }, 0);
    }

    programFindFormGridClickOK(programRowData) {
        angular.element('#programQuery').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.rskProgramcode = programRowData[0].programCode;
            this.dataModified();
            this.focusId = "rskProgramcode";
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
        if (this.rskRecord) {
            this.rskRecord.customerNumber = selectedRow[0].customer;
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
            this.rskRecord.workSupervisor = rows[0].loginId;
            this.findFormLoaded.workSupervisor = false;
        } else if (this.findFormLoaded.owner) {
            this.rskRecord.owner = rows[0].loginId;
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
        if (this.rskRecord) {
            this.rskRecord.rskSupplier = supplierRowData.supplierNumber;
            this.rskRecord.siteCode = supplierRowData.siteCode;
            this.updateSiteCode(false);
            this.focusId = "rskSupplier";
            this.doFocus();
            this.dataModified();
        }
    }

    lookupPartNumber () {
        if (this.rskRecord && this.rskRecord.rskPn) {
            let params = {
                "partNumber":   this.rskRecord.rskPn,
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
        if (this.rskRecord) {
            this.viewInfoDrilldown(this.rskRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    drilldownBuyer() {
        this.viewInfoDrilldown(this.rskRecord.rskBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.rskRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.rskRecord.rskSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.rskRecord.siteCode);
    }

    partNumberDrillDownOpen() {
        this.viewInfoDrilldown(this.rskRecord.rskPn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    ownerDrillDownOpen() {
        this.viewInfoDrilldown(this.rskRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    //Author
    drilldownRskInspector() {
        this.findFormLoaded.infoDrillDown = true;
        this.viewInfoDrilldown(this.rskRecord.rskInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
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

    makeRskTypeValidationFieldsObject(lockField, validationField, requiredField, forceRequiredField) {
        return { lockField, validationField, requiredField, forceRequiredField };
    }

    getUiElementsToRskTypeValidationFields() {
        return {
            "rskSummary":     this.makeRskTypeValidationFieldsObject(null, null, null, "forceRskSummary"),
            "rskPo":          this.makeRskTypeValidationFieldsObject("lockPoFld", "poNumberValidate", null),
            "rskLn":          this.makeRskTypeValidationFieldsObject("lockPoLineFld", "poNumberValidate", null),
            "rskSupplier":    this.makeRskTypeValidationFieldsObject("lockSupplierFld", "snValidate", null),
            "siteCode":       this.makeRskTypeValidationFieldsObject("lockSiteCode", null, null),
            "rskPn":          this.makeRskTypeValidationFieldsObject("lockPnFld", "pnValidate", null),
            "rskContract":    this.makeRskTypeValidationFieldsObject("lockContractFld", "contractValidate", null),
            "rskProject":     this.makeRskTypeValidationFieldsObject("lockProjectFld", "projectValidate", null),
            "rskProgramcode": this.makeRskTypeValidationFieldsObject("lockProgramFld", "programValidate", null),
            "planner":        this.makeRskTypeValidationFieldsObject("lockPlannerFld", null, null),
            "rskBuyer":       this.makeRskTypeValidationFieldsObject("lockBuyerFld", null, null),
            "customerNumber": this.makeRskTypeValidationFieldsObject("lockCustomerNumber", "customerNumberValidate", null)
        };
    }

    defaultUiFields() {
        this.adminDrawerView = [
            {
                "id":                      "rskProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskProjectDesc",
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
                "id":                      "rskSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "RSK_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "maxlength":               '255',
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskSummary",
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
                "id":                      "rskPo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskPo",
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
                "id":                      "rskLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskLn",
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
                "dataSourceName":          "rskRecord",
                "bindValue":               "releaseNum",
                "ngChangeEventName":       "dataModified",
                "minimum":                 0,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "rskSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskSupPn",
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
                "id":                      "rskSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskSupplier",
                "dropdownselection":       "supplierList",
                "ngChangeEventName":       "dataModified",
                "ngBlurEventName":         "supplierBlurred",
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
                "dataSourceName":          "rskRecord",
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
                "id":                      "rskDateCreat",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskDateCreat",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_AWARE"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MFG_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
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
                "id":                      "rskPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskPn",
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
                "isReadOnly":              true, //WR-TWJ-783JMW0007.38
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "partDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "rskPnRev",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskPnRev",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "rskCommodity",
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.44
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskCommodity",
                "maxlength":               81,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "rskModelNumber",
                "elementType":             "input",
                "displayLabelID":          "END_USE_PART_MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.47
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskModelNumber",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id":                      "rskPartCriticality",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.50
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskPartCriticality",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_CRITICALITY"
            },
            {
                "id":                      "rskMslLevel",
                "elementType":             "input",
                "displayLabelID":          "MOISTURE_SENSITIVITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.53
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskMslLevel",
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
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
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
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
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
                "dataSourceName":          "rskRecord",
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
                "id":                      "rskContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskContract",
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
                "id":                      "rskProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskProject",
                "ngClickEventName":        "projectFindForm",
                "ngChangeEventName":       "dataModified",
                "ngBlurEventName":          "getProjectData",
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "rskPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskPriority",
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
                "id":                      "rskProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskProgramcode",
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
                "id":                      "rskDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.63
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskDrawNum",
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
                "id":                      "rskDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskDrawRev",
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
                "dataSourceName":          "rskRecord",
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
                "id":                      "rskBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskBuyer",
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
                "id":                      "rskInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0006.07
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskInspector",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRskInspector",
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
                "dataSourceName":          "rskRecord",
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
                "dataSourceName":          "rskRecord",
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
                "dataSourceName":          "rskRecord",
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
                "dataSourceName":          "rskRecord",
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
                "dataSourceName":          "rskRecord",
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
        if (this.isFromUIConfig && this.rskTypeDomain) {
            [ ...this.criticalView,
                ...this.partView,
                ...this.standardView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "rskTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }
    disableAllValidationIcons() {
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.rskTypeDomain && this.rskTypeDomain.isFieldReadOnly)) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.criticalView);
            this.disableValidationIcons(this.partView);
            this.disableValidationIcons(this.standardView);
        }
    }
}

export default RskIdentificationController;
