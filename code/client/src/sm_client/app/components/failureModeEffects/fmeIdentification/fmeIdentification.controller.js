// LINT_TAG 12C3CB9FACB50EA46F914A11677C921C0EEB9F1217872D6A360E7CA7E9AF5014
'use strict';
import $log from 'hlog';
import FailureModeEffectsController from '../failureModeEffects.controller';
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

class FmeIdentificationController extends FailureModeEffectsController {
    constructor(fmeIdentificationService, dataService, $state, failureModeEffectsDomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, fmeTypeDomain, failureModeEffectsService, notificationService) {
        super('fmeIdentification', dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent.vm;
        this.compile = $compile;
        this.location = $location;
        this.fmeIdentificationService = fmeIdentificationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        this.stateName = $state.current.name;
        this.isFromUIConfig = false;
        let self = this;
        if (this.stateName.includes('fmetypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.fmeRecord = {};
            this.fmeTypeDomain = fmeTypeDomain;
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "fmeList tip:logout" );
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

        $scope.$on('FME_TYPE_RECORD_CHANGED', (event, recordSaved) => {
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        $scope.$on('CANCEL_FME_TYPE_CHANGES', () => {
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        $scope.$on(this.BROADCAST_MESSAGES.CREATE_FME, () => {
            this.initializeFmeIdentificationFields();
        });

        $scope.$on(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        $scope.$on(this.BROADCAST_MESSAGES.SAVE_FME, () => {
            this.saveData();
        });

        $scope.$on(this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeFmeIdentificationFields();
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.initializeFmeIdentificationFields();

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("FMEIdentificationParentId", displayAdminPane);
        this.domain.currentTab = this.name;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "fmeTypeDomain.localizationService.modifiedLang", null);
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
                this.fmeRecord = {};
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.fmeRecord);
            }
            if (this.isIdentificationViewOnly()) {
                this.setScreenViewOnly();
            }
            if (this.userData.restrictSupplier && !this.isFromUIConfig) {
                this.getDefaultContacts(this.fmeRecord);
            }
            this.populateSupplierSiteCodes(lodash.get(this, "lookUpUIElementById.fmeSupplier.isReadOnly", false));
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
        return this.isFromUIConfig || this.isScreenReadOnly() || this.fmeRecord.fmeStatus != 'NEW';
    }

    getFmeRecordForIdentification() {
        this.fmeRecord = angular.copy(this.domain.getFmeRecord() ? this.domain.getFmeRecord() : {});
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.criticalView, this.partView, this.standardView ];
    }

    /** Disable and enable field based on FME type */
    enableDisableField() {
        if (this.domain.getFmeType()) {
            let uiElementsToEnableDisableFields = this.getUiElementsToFmeTypeValidationFields();
            let uiElementsKey = Object.keys(uiElementsToEnableDisableFields);
            uiElementsKey.forEach(elementId => {
                let lockAndValidationField = uiElementsToEnableDisableFields[elementId];
                let lockFieldValue = this.domain.getFmeType()[lockAndValidationField.lockField];
                let validateFieldValue = this.domain.getFmeType()[lockAndValidationField.validationField] ?
                    this.domain.getFmeType()[lockAndValidationField.validationField] : "O";
                let requiredFieldValue = this.domain.getFmeType()[lockAndValidationField.requiredField];
                let forceRequiredValue = this.domain.getFmeType()[lockAndValidationField.forceRequiredField];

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
        let supplierFieldId = [ "fmeSupplier" ];
        let disableWhenSupRestricted = [ "siteCode", "fmeContract", "fmeProject", "customerNumber" ];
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
        super.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateFmeType);
    }

    updateFmeType(scope) {
        let self = scope;
        if (self.isWebAdminAndFromUiConfig()) {
            self.updateCustomElementsValidations(self);
            self.fmeTypeDomain.recordEdited = true;
            self.fmeTypeDomain.saveDataDisable = false;
            self.setValidationTypeBasedOnPoNumber(self);
            let uiElementsToFmeTypeValidationFields = self.getUiElementsToFmeTypeValidationFields();
            let uiElementsForValidation = Object.keys(uiElementsToFmeTypeValidationFields);
            uiElementsForValidation.forEach(elementId => {
                let validationFields = uiElementsToFmeTypeValidationFields[elementId];
                if (validationFields.lockField) {
                    self.domain.getFmeType()[validationFields.lockField] = self.lookUpUIElementById[elementId].isLocked ? "T" : "F";
                }
                if (validationFields.validationField) {
                    self.domain.getFmeType()[validationFields.validationField] = self.lookUpUIElementById[elementId].validationType;
                }
                if (validationFields.forceRequiredField) {
                    self.domain.getFmeType()[validationFields.forceRequiredField] = self.lookUpUIElementById[elementId].forceRequired;
                }
            });
            self.setIsRequiredBasedOnPoNumber(self);
        }
    }

    setValidationTypeBasedOnPoNumber (self) {
        self.lookUpUIElementById['fmeLn'].validationType = self.lookUpUIElementById['fmePo'].validationType;
    }

    setIsRequiredBasedOnPoNumber(self) {
        self.lookUpUIElementById.fmePo.isRequired = self.domain.getFmeType().poNumberValidate == 'V';
        self.lookUpUIElementById.fmeLn.isRequired = self.domain.getFmeType().poNumberValidate == 'V';
        self.lookUpUIElementById.releaseNum.isRequired = self.domain.getFmeType().poNumberValidate == 'V';
    }

    loadUILayout() {
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getFmeType()) && this.domain.getFmeType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getFmeType().type,
                    "typeRev":      this.domain.getFmeType().typeRev,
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
            "typeCode":     this.domain.getFmeType().type,
            "typeRev":      this.domain.getFmeType().typeRev,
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
            "connectWith": '#FMEIdentificationParentId .tipitem',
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
                    this.updateFmeType(this);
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
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeFmeIdentificationFields() {
        this.getFmeRecordForIdentification();
        if (this.domain.isFmeCreating) {
            this.setDefaultValues();
        }
        this.initializeUILayout();
    }

    setDefaultValues() {
        if (this.domain.isFmeCreating) {
            this.dataService.getCurrentDBTime()
                .then(result => result.data)
                .then(data => {
                    if (data.currentDate) {
                        this.fmeRecord.fmeDateCreat = this.frmtDateToDate(data.currentDate);
                    }
                });
            this.fmeRecord.fmeInspector = this.userData.loginId;
            this.fmeRecord.releaseNum = 0;
        }
    }

    getReadOnlyFmeRecordOnThisScreen() {
        return angular.copy(this.fmeRecord);
    }

    saveData(userAcceptedAllWarnings) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let fmeRecordParams = {
            "fmeRecord":               this.getReadOnlyFmeRecordOnThisScreen(),
            "isCreating":              this.domain.isFmeCreating,
            "isUpdating":              this.domain.isFmeUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "screenName":              this.name
        };
        this.formatDatesToString(fmeRecordParams.fmeRecord);

        this.failureModeEffectsService.saveOrUpdateFmeRecord(fmeRecordParams).then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.saveDataCompleted(data.fmeData, data.fmeListRow, fmeRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.fmeRecord = angular.copy(this.domain.getFmeRecord());
                this.saveCustomElementsData(this.domain.getFmeRecord())
                    .then(() => {
                        if (fmeRecordParams.isCreating) {
                            this.domain.editAfterNavigation = true;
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

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
    }

    populateSupplierSiteCodes(supplierIsReadOnly) {
        if (this.fmeRecord) {
            this.fmeRecord.supplierList = [];
            this.fmeRecord.siteCodeList = [];
            if (this.userData.suppliers ) {
                this.fmeRecord.supplierList = lodash.cloneDeep(this.userData.suppliers);
                if (supplierIsReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.fmeRecord.supplierList.length == 1 && this.isNullOrEmptyZeroAsNotNull(this.fmeRecord.fmeSupplier)) {
                        this.fmeRecord.fmeSupplier = this.fmeRecord.supplierList[0];
                        this.lookUpUIElementById.fmeSupplier.isReadOnly = true;
                    } else if (this.fmeRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1 && this.isNullOrEmptyZeroAsNotNull(this.fmeRecord.fmeSupplier)) {
                        this.fmeRecord.fmeSupplier = this.userData.restrictSupplier;
                    }
                }
            }
            this.fmeRecord.supplierList.sort();
            this.updateSiteCode(lodash.get(this, "lookUpUIElementById.siteCode.isReadOnly", false));
        }
    }

    supplierBlurred () {
        this.updateSiteCode(lodash.get(this, "lookUpUIElementById.siteCode.isReadOnly", false));
    }

    updateSiteCode(siteCodeReadOnly) {
        if (this.fmeRecord) {
            if (this.userData.restrictSupplier && this.isNullOrEmptyZeroAsNotNull(this.fmeRecord.siteCode)) {
                this.fmeRecord.siteCodeList = [];
                let fmeSupplier = this.fmeRecord.fmeSupplier;
                this.fmeRecord.siteCodeList = angular.copy(this.userData.supplierSiteCodeMap[fmeSupplier]);
                if (siteCodeReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.fmeRecord.supplierList.length == 1 && this.fmeRecord.siteCodeList.length == 1) {
                        this.fmeRecord.siteCode = this.fmeRecord.siteCodeList[0];
                        this.lookUpUIElementById.siteCode.isReadOnly = true;
                    } else if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                        //Auto select default site code if there is multiple available in list
                        this.fmeRecord.siteCode = this.userData.restrictSupplierSite;
                    }
                }
                //Clear the sitecode on supplier number change
                if (this.fmeRecord.siteCodeList && this.fmeRecord.siteCode && this.fmeRecord.siteCodeList.indexOf(this.fmeRecord.siteCode) < 0) {
                    this.fmeRecord.siteCode = "";
                }
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.fmeRecord && this.fmeRecord.fmeSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.fmeRecord.fmeSupplier
            };
            this.dataService.getSupplierName(params)
                .then(result => result.data)
                .then(data => {
                    this.fmeRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                    if (this.fmeRecord.siteCodeList && this.fmeRecord.siteCode && this.fmeRecord.siteCodeList.indexOf(this.fmeRecord.siteCode) < 0) {
                        this.fmeRecord.siteCode = "";
                    }
                });
        }
    }

    openPoNumberFindForm() {
        this.findFormLoaded.poNumber = true;
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#poNumberQuery').modal('show');
            openPoNumberFindForm(this, true);
        }, 0);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        if (this.fmeRecord && selectedRow && selectedRow.length > 0) {
            this.fmeRecord.fmePo = selectedRow[0].poNumber;
            this.fmeRecord.fmeLn = selectedRow[0].poLine;
            this.fmeRecord.releaseNum = selectedRow[0].releaseNum;
            this.fmeRecord.fmePn = selectedRow[0].partNumber;
            this.loadPartNumberDetails(this.fmeRecord.fmePn);
            // this.updateSiteCode();
            this.dataModified();
            this.focusId = "fmePo";
            this.doFocus();
        }
    }
    openSupPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        this.timeout(() => {
            this.focusId = 'fmeSupPn';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.fmeRecord.fmePn, this.identScope);
        }, 0);
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        this.timeout(() => {
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.fmeRecord.fmePn);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        if (this.fmeRecord && selectedRow) {
            if (this.focusId == 'fmeSupPn') {
                this.fmeRecord.fmeSupPn = selectedRow.supplierPartNumber;
                this.dataModified();
                this.focusId = "fmeSupPn";
                this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                this.fmeRecord.mfgPartNumber = selectedRow.mfgPartNumber;
                this.dataModified();
                this.focusId = "mfgPartNumber";
                this.doFocus();
            }
        }
    }

    openPartNumberFindForm() {
        this.findFormLoaded.partNumber = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.partInfoFromItemMaster(selectedRow[0]);
        }
        this.dataModified();
        this.focusId = "fmePn";
        this.doFocus();
    }

    partInfoFromItemMaster(rec) {
        if (this.fmeRecord) {
            this.isPrevDrawNumSameToCurDrawNum(this.fmeRecord.fmeDrawNum, rec.drawingNumber);
            this.fmeRecord.fmePn = rec.partNumber;
            this.fmeRecord.partDescription = rec.partDesc;
            this.fmeRecord.fmePnRev = rec.partRevision;
            this.fmeRecord.fmeCommodity = rec.commRefNum;
            this.fmeRecord.fmeModelNumber = rec.modelNumber;
            this.fmeRecord.fmePartCriticality = rec.partCriticalityCode;
            this.fmeRecord.fmeMslLevel = rec.mslLevel;
            this.fmeRecord.productGroup = rec.prodGroup;
            this.fmeRecord.productSubgroup = rec.productSubgroup;
            this.fmeRecord.fmeDrawNum = rec.drawingNumber;
            this.fmeRecord.planner = rec.partPlanner;
            this.fmeRecord.fmeBuyer = rec.partBuyer;
        }
    }

    isPrevDrawNumSameToCurDrawNum(prevFmeDrawNum, curFmeDrawNum) {
        if (prevFmeDrawNum !== curFmeDrawNum) {
            this.fmeRecord.fmeDrawRev = "";
        }
    }

    openProductGroupFindForm() {
        this.findFormLoaded.productGroup = true;
        this.timeout(() => {
            angular.element('#productGroupQuery').modal('show');
            openProductGroupFindForm(this);
        }, 0);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (this.fmeRecord && selectedRow && selectedRow.length > 0) {
            this.fmeRecord.productGroup = selectedRow[0].productGroup;
            this.dataModified();
            this.focusId = "productGroup";
            this.doFocus();
        }
    }

    openProductSubGroupFindForm() {
        this.findFormLoaded.productSubGroup = true;
        this.timeout(() => {
            angular.element('#productSubGroupQuery').modal('show');
            openProductSubGroupFindForm(this);
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        if (this.fmeRecord && selectedRow && selectedRow.length > 0) {
            this.fmeRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.dataModified();
            this.focusId = "productSubgroup";
            this.doFocus();
        }
    }
    openContractFindForm() {
        this.findFormLoaded.contract = true;
        this.timeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        if (this.fmeRecord && selectedRow && selectedRow.length > 0) {
            this.fmeRecord.fmeContract = selectedRow[0].contract;
            if (selectedRow[0].project) {
                this.fmeRecord.fmeProject = selectedRow[0].project;
            }
            this.fmeRecord.fmePriority = selectedRow[0].priorityRating;
            this.dataModified();
            this.focusId = "fmeContract";
            this.doFocus();
        }
    }

    projectFindForm() {
        this.findFormLoaded.project = true;
        this.timeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }

    projectFindFormGridClickOK(projectRowData) {
        angular.element('#projectQuery').modal('hide');
        if (this.fmeRecord && projectRowData && projectRowData.length > 0) {
            this.fmeRecord.fmeProject = projectRowData[0].project;
            this.fmeRecord.fmePriority = projectRowData[0].priorityRating;
            if (projectRowData[0].contract) {
                this.fmeRecord.fmeContract = projectRowData[0].contract;
            }
            this.fmeRecord.fmeProjectDesc = projectRowData[0].projectDesc;
            this.dataModified();
            this.focusId = "fmeProject";
            this.doFocus();
        }
    }

    openProgramFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "FME";
        findFormParams.useContractToProgram = "F";
        findFormParams.contract = "";
        findFormParams.useProjectToProgram = "F";
        findFormParams.project = this.fmeRecord.fmeProject ? this.fmeRecord.fmeProject : '';
        this.findFormLoaded.program = true;
        this.timeout(() => {
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, findFormParams);
        }, 0);
    }

    programFindFormGridClickOK(programRowData) {
        angular.element('#programQuery').modal('hide');
        if (this.fmeRecord && programRowData && programRowData.length > 0) {
            this.fmeRecord.fmeProgramcode = programRowData[0].programCode;
            this.dataModified();
            this.focusId = "fmeProgramcode";
            this.doFocus();
        }
    }

    openCustomerFindForm() {
        this.findFormLoaded.customer = true;
        this.timeout(() => {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        if (this.fmeRecord && selectedRow && selectedRow.length > 0) {
            this.fmeRecord.customerNumber = selectedRow[0].customer;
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
        if (this.fmeRecord && rows && rows.length > 0) {
            if (this.findFormLoaded.workSupervisor) {
                this.fmeRecord.workSupervisor = rows[0].loginId;
                this.findFormLoaded.workSupervisor = false;
            } else if (this.findFormLoaded.owner) {
                this.fmeRecord.owner = rows[0].loginId;
                this.findFormLoaded.owner = false;
                this.isOwnerValid = true;
            }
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
        this.timeout(() => {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (this.fmeRecord && supplierRowData) {
            this.fmeRecord.fmeSupplier = supplierRowData.supplierNumber;
            this.fmeRecord.siteCode = supplierRowData.siteCode;
            this.updateSiteCode(false);
            this.focusId = "fmeSupplier";
            this.doFocus();
            this.dataModified();
        }
    }

    lookupPartNumber () {
        if (this.fmeRecord && this.fmeRecord.fmePn) {
            let params = {
                "partNumber":   this.fmeRecord.fmePn,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params)
                .then(result =>  result.data)
                .then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else  if (data.itemMaster) {
                        this.partInfoFromItemMaster(data.itemMaster);
                    } else {
                        //Clear the part number associated fields when there is no valid pn record for the corresponding part number input
                        this.partInfoFromItemMaster({});
                    }
                    this.dataModified();
                });
        } else {
            this.partInfoFromItemMaster({});
        }
    }

    drilldownSupervisor() {
        if (this.fmeRecord) {
            this.viewInfoDrilldown(this.fmeRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    drilldownBuyer() {
        this.viewInfoDrilldown(this.fmeRecord.fmeBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.fmeRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.fmeRecord.fmeSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.fmeRecord.siteCode);
    }

    partNumberDrillDownOpen() {
        this.viewInfoDrilldown(this.fmeRecord.fmePn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    ownerDrillDownOpen() {
        this.viewInfoDrilldown(this.fmeRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    //Author
    drilldownFmeInspector() {
        this.findFormLoaded.infoDrillDown = true;
        this.viewInfoDrilldown(this.fmeRecord.fmeInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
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

    makeFmeTypeValidationFieldsObject(lockField, validationField, requiredField, forceRequiredField) {
        return { lockField, validationField, requiredField, forceRequiredField };
    }

    getUiElementsToFmeTypeValidationFields() {
        return {
            "fmeSummary":     this.makeFmeTypeValidationFieldsObject(null, null, null, "forceFmeSummary"),
            "fmePo":          this.makeFmeTypeValidationFieldsObject("lockPoFld", "poNumberValidate", null),
            "fmeLn":          this.makeFmeTypeValidationFieldsObject("lockPoLineFld", "poNumberValidate", null),
            "fmeSupplier":    this.makeFmeTypeValidationFieldsObject("lockSupplierFld", "snValidate", null),
            "siteCode":       this.makeFmeTypeValidationFieldsObject("lockSiteCode", null, null),
            "fmePn":          this.makeFmeTypeValidationFieldsObject("lockPnFld", "pnValidate", null),
            "fmeContract":    this.makeFmeTypeValidationFieldsObject("lockContractFld", "contractValidate", null),
            "fmeProject":     this.makeFmeTypeValidationFieldsObject("lockProjectFld", "projectValidate", null),
            "fmeProgramcode": this.makeFmeTypeValidationFieldsObject("lockProgramFld", "programValidate", null),
            "planner":        this.makeFmeTypeValidationFieldsObject("lockPlannerFld", null, null),
            "fmeBuyer":       this.makeFmeTypeValidationFieldsObject("lockBuyerFld", null, null),
            "customerNumber": this.makeFmeTypeValidationFieldsObject("lockCustomerNumber", "customerNumberValidate", null)
        };
    }

    defaultUiFields() {
        this.adminDrawerView = [
            {
                "id":                      "fmeProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeProjectDesc",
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
                "id":                      "fmeSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "FME_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "maxlength":               255,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeSummary",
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
                "id":                      "fmePo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmePo",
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
                "id":                      "fmeLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeLn",
                "ngChangeEventName":       "dataModified",
                "minimum":                 0,
                "maxlength":               10,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_LINE_NUMBER"
            },
            {
                "id":                      "releaseNum",
                "elementType":             "number",
                "displayLabelID":          "RELEASE_NUM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "releaseNum",
                "ngChangeEventName":       "dataModified",
                "minimum":                 0,
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "fmeSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeSupPn",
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
                "id":                      "fmeSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeSupplier",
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
                "dataSourceName":          "fmeRecord",
                "bindValue":               "siteCode",
                "dropdownselection":       "siteCodeList",
                "ngChangeEventName":       "dataModified",
                "maxlength":               15,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "fmeDateCreat",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeDateCreat",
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
                "dataSourceName":          "fmeRecord",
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
                "id":                      "fmePn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmePn",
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
                "dataSourceName":          "fmeRecord",
                "bindValue":               "partDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "fmePnRev",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmePnRev",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "fmeCommodity",
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.44
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeCommodity",
                "maxlength":               81,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "fmeModelNumber",
                "elementType":             "input",
                "displayLabelID":          "END_USE_PART_MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.47
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeModelNumber",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id":                      "fmePartCriticality",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.50
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmePartCriticality",
                "maxlength":               15,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_CRITICALITY"
            },
            {
                "id":                      "fmeMslLevel",
                "elementType":             "input",
                "displayLabelID":          "MOISTURE_SENSITIVITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.53
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeMslLevel",
                "maxlength":               2,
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
                "dataSourceName":          "fmeRecord",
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
                "dataSourceName":          "fmeRecord",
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
                "dataSourceName":          "fmeRecord",
                "bindValue":               "alternate",
                "ngChangeEventName":       "dataModified",
                "maxlength":               60,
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
                "id":                      "fmeContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeContract",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openContractFindForm",
                "ngBlurEventName":         "getContractData",
                "maxlength":               130,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "fmeProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeProject",
                "ngClickEventName":        "projectFindForm",
                "ngChangeEventName":       "dataModified",
                "ngBlurEventName":         "getProjectData",
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "fmePriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmePriority",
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
                "id":                      "fmeProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeProgramcode",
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
                "id":                      "fmeDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.63
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeDrawNum",
                "ngChangeEventName":       "fmeDrawNumModified",
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_NUMBER"
            },
            {
                "id":                      "fmeDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeDrawRev",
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
                "dataSourceName":          "fmeRecord",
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
                "id":                      "fmeBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeBuyer",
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
                "id":                      "fmeInspector",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0006.07
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeInspector",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownFmeInspector",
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
                "dataSourceName":          "fmeRecord",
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
                "dataSourceName":          "fmeRecord",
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
                "dataSourceName":          "fmeRecord",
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
                "dataSourceName":          "fmeRecord",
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
                "dataSourceName":          "fmeRecord",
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
        if (this.isFromUIConfig && this.fmeTypeDomain) {
            [ ...this.criticalView,
                ...this.partView,
                ...this.standardView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "fmeTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    fmeDrawNumModified () {
        this.fmeRecord.fmeDrawRev = null;
        this.dataModified();
    }

    getProjectData() {
        if (!this.isNullOrEmpty(this.fmeRecord.fmeProject)) {
            let params = {
                "project":      this.fmeRecord.fmeProject,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.fmeRecord.fmeContract = projectList[0].contract;
                        }
                        this.fmeRecord.fmePriority = projectList[0].priorityRating;
                        this.fmeRecord.fmeProjectDesc = projectList[0].projectDesc;
                    } else {
                        this.fmeRecord.fmeContract = '';
                        this.fmeRecord.fmePriority = '';
                        this.fmeRecord.fmeProjectDesc = '';
                    }
                }
            });
        }
    }

    getContractData() {
        if (!this.isNullOrEmpty(this.fmeRecord.fmeContract)) {
            let params = {
                "contract":     this.fmeRecord.fmeContract,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].project) {
                            this.fmeRecord.fmeProject = projectList[0].project;
                        }
                        this.fmeRecord.fmePriority = projectList[0].priorityRating;
                    }
                }
            });
        }
    }
    disableAllValidationIcons() {
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.criticalView);
            this.disableValidationIcons(this.partView);
            this.disableValidationIcons(this.standardView);
        }
    }
}

export default FmeIdentificationController;
