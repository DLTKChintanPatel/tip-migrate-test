// LINT_TAG 3056FBC29C5E8E7A0CBBFE9D91620AE96870835B02574C4997BBF81866B2B0B8
'use strict';
import $log from 'hlog';
import AdvProductQualityController from '../advProductQuality.controller';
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

class ApqIdentificationController extends AdvProductQualityController {
    constructor(apqIdentificationService, dataService, $state, advProductQualityDomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, apqTypeDomain, advProductQualityService, notificationService) {
        super('apqIdentification', dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent.vm;
        this.compile = $compile;
        this.location = $location;
        this.apqIdentificationService = apqIdentificationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};

        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("apqsn"))  {
            let apqsn = url.searchParams.get("apqsn");
            if (apqsn) {
                this.apqsn = apqsn;
            }
        } else {
            this.apqsn = $stateParams.apqsn;
        }

        this.stateName = $state.current.name;
        this.isFromUIConfig = false;
        let self = this;
        if (this.stateName.includes('apqtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.apqRecord = {};
            this.apqTypeDomain = apqTypeDomain;
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "apqList tip:logout" );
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

        $scope.$on('APQ_TYPE_RECORD_CHANGED', (event, recordSaved) => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        $scope.$on('CANCEL_APQ_TYPE_CHANGES', () => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        $scope.$on(this.BROADCAST_MESSAGES.CREATE_APQ, () => {
            this.initializeApqIdentificationFields();
        });

        $scope.$on(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        $scope.$on(this.BROADCAST_MESSAGES.SAVE_APQ, () => {
            this.saveData();
        });

        $scope.$on(this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeApqIdentificationFields();
        });

        $scope.$on("UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.initializeApqIdentificationFields();

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("APQIdentificationParentId", displayAdminPane);
        this.domain.currentTab = this.name;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "apqTypeDomain.localizationService.modifiedLang", null);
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
            this.lookUpUIElementById = super.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            if (this.isFromUIConfig) {
                this.apqRecord = {};
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.apqRecord);
            }
            if (this.isIdentificationViewOnly()) {
                this.setScreenViewOnly();
            }
            if (this.userData.restrictSupplier && !this.isFromUIConfig) {
                this.getDefaultContacts(this.apqRecord);
            }
            this.populateSupplierSiteCodes(lodash.get(this, "lookUpUIElementById.apqSupplier.isReadOnly", false));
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
        return this.isFromUIConfig || this.isScreenReadOnly() || this.apqRecord.apqStatus != 'NEW';
    }

    getApqRecordForIdentification() {
        this.apqRecord = angular.copy(this.domain.getApqRecord() ? this.domain.getApqRecord() : {});
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.criticalView, this.partView, this.standardView ];
    }

    /** Disable and enable field based on APQ type */
    enableDisableField() {
        if (this.domain.getApqType()) {
            let uiElementsToEnableDisableFields = this.getUiElementsToApqTypeValidationFields();
            let uiElementsKey = Object.keys(uiElementsToEnableDisableFields);
            uiElementsKey.forEach(elementId => {
                let lockAndValidationField = uiElementsToEnableDisableFields[elementId];
                let lockFieldValue = this.domain.getApqType()[lockAndValidationField.lockField];
                let validateFieldValue = this.domain.getApqType()[lockAndValidationField.validationField] ?
                    this.domain.getApqType()[lockAndValidationField.validationField] : "O";
                let requiredFieldValue = this.domain.getApqType()[lockAndValidationField.requiredField];
                let forceRequiredValue = this.domain.getApqType()[lockAndValidationField.forceRequiredField];

                this.setElementState(elementId, lockFieldValue, validateFieldValue, requiredFieldValue, forceRequiredValue); // !:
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
        let supplierFieldId = [ "apqSupplier" ];
        let disableWhenSupRestricted = [ "siteCode", "apqContract", "apqProject", "customerNumber" ];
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
        super.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateApqType);
    }

    updateApqType(scope) {
        let self = scope;
        if (self.isWebAdminAndFromUiConfig() && self.apqTypeDomain && !self.apqTypeDomain.isScreenReadOnly) {
            self.updateCustomElementsValidations(self);
            self.apqTypeDomain.recordEdited = true;
            self.apqTypeDomain.saveDataDisable = false;
            let uiElementsToApqTypeValidationFields = self.getUiElementsToApqTypeValidationFields();
            let uiElementsForValidation = Object.keys(uiElementsToApqTypeValidationFields);
            uiElementsForValidation.forEach(elementId => {
                let validationFields = uiElementsToApqTypeValidationFields[elementId];
                if (validationFields.lockField) {
                    self.domain.getApqType()[validationFields.lockField] = self.lookUpUIElementById[elementId].isLocked ? "T" : "F";
                }
                if (validationFields.validationField) {
                    self.domain.getApqType()[validationFields.validationField] = self.lookUpUIElementById[elementId].validationType;
                }
                if (validationFields.forceRequiredField) {
                    self.domain.getApqType()[validationFields.forceRequiredField] = self.lookUpUIElementById[elementId].forceRequired;
                }
            });
            self.setIsRequiredBasedOnPoNumber(self);
        }
    }

    setIsRequiredBasedOnPoNumber(self) {
        self.lookUpUIElementById.apqPo.isRequired = self.domain.getApqType().poNumberValidate == 'V';
        self.lookUpUIElementById.apqLn.isRequired = self.domain.getApqType().poNumberValidate == 'V';
        self.lookUpUIElementById.releaseNum.isRequired = self.domain.getApqType().poNumberValidate == 'V';
    }

    loadUILayout() {
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getApqType()) && this.domain.getApqType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getApqType().type,
                    "typeRev":      this.domain.getApqType().typeRev,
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
            "typeCode":     this.domain.getApqType().type,
            "typeRev":      this.domain.getApqType().typeRev,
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
            "connectWith": '#APQIdentificationParentId .tipitem',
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
                    this.updateApqType(this);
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
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.apqTypeDomain && this.apqTypeDomain.isScreenReadOnly)) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeApqIdentificationFields() {
        if (this.apqsn) {
            let params = {
                "apqsn":        this.apqsn,
                "businessUnit": this.userData.businessUnit,
            };
            this.advProductQualityService.getApqData(params)
                .then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        if (data) {
                            this.domain.setApqData(data);
                            this.domain.setApqRecord({ ...this.domain.getApqRecord(), ...this.domain.getApqRecordAdditionalInfo() });
                            this.formatStringToDate(this.domain.getApqRecord());
                            this.resetApqRecordTextAttachmentEditFlags(this.domain.getApqRecord());
                            this.domain.setHeaderInfo(this.domain.getApqRecord());
                            if (data.isApqViewOnly) {
                                this.makeScreenViewOnly();
                            }
                            this.getApqRecordForIdentification();
                            this.initializeUILayout();
                        }
                    }
                });
        } else {
            this.getApqRecordForIdentification();
            if (this.domain.isApqCreating) {
                this.setDefaultValues();
            }
            this.initializeUILayout();
        }
    }

    setDefaultValues() {
        if (this.domain.isApqCreating) {
            this.dataService.getCurrentDBTime()
                .then(result => result.data)
                .then(data => {
                    if (data.currentDate) {
                        this.apqRecord.apqDateCreat = this.frmtDateToDate(data.currentDate);
                    }
                });
            this.apqRecord.apqInspector = this.userData.loginId;
            this.apqRecord.releaseNum = 0;
            if (this.domain.supplierRestrictionObj.supplierRestrictedWithSingleSupplier) {
                this.apqRecord.apqSupplier = this.domain.supplierRestrictionObj.defaultSupplier;
                this.apqRecord.siteCode = this.domain.supplierRestrictionObj.defaultSiteCode;
            }
        }
    }

    getReadOnlyApqRecordOnThisScreen() {
        return angular.copy(this.apqRecord);
    }

    saveData(userAcceptedAllWarnings) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let apqRecordParams = {
            "apqRecord":               this.getReadOnlyApqRecordOnThisScreen(),
            "isCreating":              this.domain.isApqCreating,
            "isUpdating":              this.domain.isApqUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "screenName":              this.name
        };
        this.formatDatesToString(apqRecordParams.apqRecord);

        this.advProductQualityService.saveOrUpdateApqRecord(apqRecordParams).then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.saveDataCompleted(data.apqData, data.apqListRow, apqRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.apqRecord = angular.copy(this.domain.getApqRecord());
                this.saveCustomElementsData(this.domain.getApqRecord())
                    .then(() => {
                        if (apqRecordParams.isCreating) {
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
        if (this.apqRecord) {
            this.apqRecord.supplierList = [];
            this.apqRecord.siteCodeList = [];
            if (this.userData.suppliers) {
                this.apqRecord.supplierList = lodash.cloneDeep(this.userData.suppliers);
                if (supplierIsReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.apqRecord.supplierList.length == 1 && this.isNullOrEmptyZeroAsNotNull(this.apqRecord.apqSupplier)) {
                        this.apqRecord.apqSupplier = this.apqRecord.supplierList[0];
                        this.lookUpUIElementById.apqSupplier.isReadOnly = true;
                    } else if (this.apqRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1  && this.isNullOrEmptyZeroAsNotNull(this.apqRecord.apqSupplier)) {
                        this.apqRecord.apqSupplier = this.userData.restrictSupplier;
                    }
                }
            }
            this.apqRecord.supplierList.sort();
            this.updateSiteCode(lodash.get(this, "lookUpUIElementById.siteCode.isReadOnly", false));
        }
    }

    updateSiteCode(siteCodeReadOnly) {
        if (this.apqRecord) {
            if (this.userData.restrictSupplier && this.isNullOrEmptyZeroAsNotNull(this.apqRecord.siteCode)) {
                this.apqRecord.siteCodeList = [];
                let apqSupplier = this.apqRecord.apqSupplier;
                this.apqRecord.siteCodeList = angular.copy(this.userData.supplierSiteCodeMap[apqSupplier]);
                if (siteCodeReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.apqRecord.supplierList.length == 1 && this.apqRecord.siteCodeList.length == 1) {
                        this.apqRecord.siteCode = this.apqRecord.siteCodeList[0];
                        this.lookUpUIElementById.siteCode.isReadOnly = true;
                    } else if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                        //Auto select default site code if there is multiple available in list
                        this.apqRecord.siteCode = this.userData.restrictSupplierSite;
                    }
                }
                //Clear the sitecode on supplier number change
                if (this.apqRecord.siteCodeList && this.apqRecord.siteCode && this.apqRecord.siteCodeList.indexOf(this.apqRecord.siteCode) < 0) {
                    this.apqRecord.siteCode = "";
                }
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.apqRecord && this.apqRecord.apqSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.apqRecord.apqSupplier
            };
            this.dataService.getSupplierName(params)
                .then(result => result.data)
                .then(data => {
                    this.apqRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                    if (this.apqRecord.siteCodeList && this.apqRecord.siteCode && this.apqRecord.siteCodeList.indexOf(this.apqRecord.siteCode) < 0) {
                        this.apqRecord.siteCode = "";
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
        if (this.apqRecord) {
            this.apqRecord.apqPo = selectedRow[0].poNumber;
            this.apqRecord.apqLn = selectedRow[0].poLine;
            this.apqRecord.releaseNum = selectedRow[0].releaseNum;
            this.apqRecord.apqPn = selectedRow[0].partNumber;
            this.loadPartNumberDetails(this.apqRecord.apqPn);
            // this.updateSiteCode();
            this.dataModified();
            this.focusId = "apqPo";
            this.doFocus();
        }
    }
    openSupPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => {
            this.focusId = 'apqSupPn';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.apqRecord.apqPn, this.identScope);
        }, 0);
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => {
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.apqRecord.apqPn);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        if (this.apqRecord) {
            if (this.focusId == 'apqSupPn') {
                this.apqRecord.apqSupPn = selectedRow.supplierPartNumber;
                this.dataModified();
                this.focusId = "apqSupPn";
                this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                this.apqRecord.mfgPartNumber = selectedRow.mfgPartNumber;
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
        this.focusId = "apqPn";
        this.doFocus();
    }

    partInfoFromItemMaster(rec) {
        if (this.apqRecord) {
            this.apqRecord.apqPn = rec.partNumber;
            this.apqRecord.partDescription = rec.partDesc;
            this.apqRecord.apqPnRev = rec.partRevision;
            this.apqRecord.apqCommodity = rec.commRefNum;
            this.apqRecord.apqModelNumber = rec.modelNumber;
            this.apqRecord.apqPartCriticality = rec.partCriticalityCode;
            this.apqRecord.apqMslLevel = rec.apqMslLevel;
            this.apqRecord.productGroup = rec.partGroup;
            this.apqRecord.productSubgroup = rec.productSubgroup;
            this.apqRecord.apqDrawNum = rec.drawingNumber;
            this.apqRecord.planner = rec.partPlanner;
            this.apqRecord.apqBuyer = rec.partBuyer;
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
        if (this.apqRecord) {
            this.apqRecord.productGroup = selectedRow[0].productGroup;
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
        if (this.apqRecord) {
            this.apqRecord.productSubgroup = selectedRow[0].productSubgroup;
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
        if (this.apqRecord) {
            this.apqRecord.apqContract = selectedRow[0].contract;
            if (selectedRow[0].project) {
                this.apqRecord.apqProject = selectedRow[0].project;
            }
            this.dataModified();
            this.focusId = "apqContract";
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
        if (this.apqRecord) {
            this.apqRecord.apqProject = projectRowData[0].project;
            this.populateProjectRelatedFields(projectRowData[0]);
        }
    }

    lookUpProject() {
        let project = lodash.get(this, "apqRecord.apqProject", null);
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
        if (this.apqRecord) {
            this.apqRecord.apqPriority = projectRecord.priorityRating;
            this.apqRecord.apqProjectDesc = projectRecord.projectDesc;
            if (projectRecord.contract) {
                this.apqRecord.apqContract = projectRecord.contract;
            }
            this.dataModified();
        }
    }

    openProgramFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "APQ";
        findFormParams.useContractToProgram = "F";
        findFormParams.contract = "";
        findFormParams.useProjectToProgram = "F";
        findFormParams.project = this.apqRecord.apqProject ? this.apqRecord.apqProject : '';
        this.findFormLoaded.program = true;
        setTimeout(() => {
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, findFormParams);
        }, 0);
    }

    programFindFormGridClickOK(programRowData) {
        angular.element('#programQuery').modal('hide');
        if (this.apqRecord) {
            this.apqRecord.apqProgramcode = programRowData[0].programCode;
            this.dataModified();
            this.focusId = "apqProgramcode";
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
        if (this.apqRecord) {
            this.apqRecord.customerNumber = selectedRow[0].customer;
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
            this.apqRecord.workSupervisor = rows[0].loginId;
            this.findFormLoaded.workSupervisor = false;
        } else if (this.findFormLoaded.owner) {
            this.apqRecord.owner = rows[0].loginId;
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
        if (this.apqRecord) {
            this.apqRecord.apqSupplier = supplierRowData.supplierNumber;
            this.apqRecord.siteCode = supplierRowData.siteCode;
            this.updateSiteCode(false);
            this.focusId = "apqSupplier";
            this.doFocus();
            this.dataModified();
        }
    }

    lookupPartNumber () {
        if (this.apqRecord && this.apqRecord.apqPn) {
            let params = {
                "partNumber":   this.apqRecord.apqPn,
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
        if (this.apqRecord) {
            this.viewInfoDrilldown(this.apqRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    drilldownBuyer() {
        this.viewInfoDrilldown(this.apqRecord.apqBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.apqRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.apqRecord.apqSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.apqRecord.siteCode);
    }

    partNumberDrillDownOpen() {
        this.viewInfoDrilldown(this.apqRecord.apqPn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    ownerDrillDownOpen() {
        this.viewInfoDrilldown(this.apqRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    //Author
    drilldownApqInspector() {
        this.findFormLoaded.infoDrillDown = true;
        this.viewInfoDrilldown(this.apqRecord.apqInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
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

    makeApqTypeValidationFieldsObject(lockField, validationField, requiredField, forceRequiredField) {
        return { lockField, validationField, requiredField, forceRequiredField };
    }

    getUiElementsToApqTypeValidationFields() {
        return {
            "apqSummary":     this.makeApqTypeValidationFieldsObject(null, null, null, "forceApqSummary"),
            "apqPo":          this.makeApqTypeValidationFieldsObject("lockPoFld", "poNumberValidate", null),
            "apqLn":          this.makeApqTypeValidationFieldsObject("lockPoLineFld", null, null),
            "apqSupplier":    this.makeApqTypeValidationFieldsObject("lockSupplierFld", "snValidate", null),
            "siteCode":       this.makeApqTypeValidationFieldsObject("lockSiteCode", null, null),
            "apqPn":          this.makeApqTypeValidationFieldsObject("lockPnFld", "pnValidate", null),
            "apqContract":    this.makeApqTypeValidationFieldsObject("lockContractFld", "contractValidate", null),
            "apqProject":     this.makeApqTypeValidationFieldsObject("lockProjectFld", "projectValidate", null),
            "apqProgramcode": this.makeApqTypeValidationFieldsObject("lockProgramFld", "programValidate", null),
            "planner":        this.makeApqTypeValidationFieldsObject("lockPlannerFld", null, null),
            "apqBuyer":       this.makeApqTypeValidationFieldsObject("lockBuyerFld", null, null),
            "customerNumber": this.makeApqTypeValidationFieldsObject("lockCustomerNumber", "customerNumberValidate", null)
        };
    }

    defaultUiFields() {
        this.adminDrawerView = [
            {
                "id":                      "apqProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqProjectDesc",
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
                "id":                      "apqSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "APQ_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "maxlength":               '255',
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqSummary",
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
                "id":                      "apqPo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqPo",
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
                "id":                      "apqLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqLn",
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
                "dataSourceName":          "apqRecord",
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
                "id":                      "apqSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqSupPn",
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
                "id":                      "apqSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqSupplier",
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
                "dataSourceName":          "apqRecord",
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
                "id":                      "apqDateCreat",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqDateCreat",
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
                "dataSourceName":          "apqRecord",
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
                "id":                      "apqPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqPn",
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
                "dataSourceName":          "apqRecord",
                "bindValue":               "partDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "apqPnRev",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqPnRev",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "apqCommodity",
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.44
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqCommodity",
                "maxlength":               81,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "apqModelNumber",
                "elementType":             "input",
                "displayLabelID":          "END_USE_PART_MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.47
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqModelNumber",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id":                      "apqPartCriticality",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.50
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqPartCriticality",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_CRITICALITY"
            },
            {
                "id":                      "apqMslLevel",
                "elementType":             "input",
                "displayLabelID":          "MOISTURE_SENSITIVITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.53
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqMslLevel",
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
                "dataSourceName":          "apqRecord",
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
                "dataSourceName":          "apqRecord",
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
                "dataSourceName":          "apqRecord",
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
                "id":                      "apqContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqContract",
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
                "id":                      "apqProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqProject",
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
                "id":                      "apqPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqPriority",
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
                "id":                      "apqProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqProgramcode",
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
                "id":                      "apqDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.63
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqDrawNum",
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
                "id":                      "apqDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqDrawRev",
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
                "dataSourceName":          "apqRecord",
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
                "id":                      "apqBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqBuyer",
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
                "id":                      "apqInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0006.07
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqInspector",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownApqInspector",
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
                "dataSourceName":          "apqRecord",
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
                "dataSourceName":          "apqRecord",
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
                "dataSourceName":          "apqRecord",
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
                "dataSourceName":          "apqRecord",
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
                "dataSourceName":          "apqRecord",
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
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.apqTypeDomain && this.apqTypeDomain.isScreenReadOnly)) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.criticalView);
            this.disableValidationIcons(this.partView);
            this.disableValidationIcons(this.standardView);
        }
        if (this.isFromUIConfig && this.apqTypeDomain) {
            [ ...this.criticalView,
                ...this.partView,
                ...this.standardView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "apqTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }
}

export default ApqIdentificationController;
