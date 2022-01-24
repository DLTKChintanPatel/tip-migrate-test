// LINT_TAG B1F0F683114B9D7B8B4B5F8AF2347D55D37FD8092FA47419C7BCB7314BBE8D02
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';
import { openProcedureCodeFindForm } from '../../../common/procedureCodeFindForm/procedureCodeFindForm.controller';
import { openAssetFamilyFindForm } from '../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';
import { openSupplierFindForm } from './../../../common/supplierFindForm/supplierFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';
import lodash from 'lodash';

class GTMasterCalibrationController extends GTMasterController {
    constructor(gtMasterCalibrationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterCalibrationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.$state = $state;
        this.stateName = $state.current.name;
        this.fromState = $stateParams.fromState;
        this.gtMasterCalibrationService = gtMasterCalibrationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;
        this.warningMessOkClickAction = null;
        this.findFormLoaded = {};
        this.currentScreenName = 'gtMasterCalibration';
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsCalibration232");

        if (this.$state.current.name.includes('gttypeuiconfig')) {
            this.isFromGtMasterUIConfig = true;
            this.gttypedomain = gttypedomain;
            this.gtType = gttypedomain.gtType;
            this.setLanguageFromUiConfiguration();
        } else {
            if (this.domain.isAuthorizedAccess) {
                this.validateGtUnAuthorizedAccess("GTtsCalibration232");
            }
        }

        let self = this;

        this.calibrateCateogory = [ 'I', 'E' ];
        this.passFailList = [ 'P', 'F' ];
        this.freqTypeList = [ 'Days', 'Weeks', 'Months', 'Uses' ];
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        } );
        $scope.$on( 'CANCEL_DATA_CHILD', function ( ) {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        } );

        $scope.$on( 'SAVE_DATA_GT_TYPE', function ( ) {
            self.saveConfiguration();
        } );

        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.domain.gtMaster);
        } );

        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.formatFrequencyType();
            self.domain.gtMaster.siteCodeList = [];
            self.loadGtMasterIdentificationData();
        });
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.formatFrequencyType();
            self.domain.gtMaster.siteCodeList = [];
            self.loadGtMasterIdentificationData();
        } );
        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });
        // $scope.$on( '$stateChangeStart', function ( event ) {
        //     if ( self.domain.recordEdited ) {
        //         self.goingToStateWithoutSaving = self.getGoingToState();
        //         $log.info("goingtostate=", self.getGoingToState());
        //         if ((self.getGoingToState() == "app.gtmaster.gtmasteridentification") ||
        //             (self.getGoingToState() == "app.gtmaster.gtmasterpropertyrecord")) {
        //             //Allow user to navigate
        //         } else {
        //             event.preventDefault();
        //             self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
        //             angular.element('#warningMessGTMasterIdentification').modal('show');
        //         }
        //     }
        // } );

        this.activate();
        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("GTMasterIdentificationParentId", displayAdminPane);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "gttypedomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }

    activate() {
        super.activate();
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.domain.gtMaster = angular.copy(this.domain.currentSelectedRecord);
            this.formatFrequencyType();
            this.domain.gtMaster.siteCodeList = [];
            // this.updateSiteCode();
        } else if (this.domain.newRecord == true && (!this.domain.gtMaster || !this.domain.gtMaster.isInitilized)) {
            this.domain.gtMaster = {};
            this.domain.gtMaster.siteCodeList = [];
        } else if (this.domain.currentSelectedRecord && (this.domain.recordEdited == true || this.domain.newRecord == true)) {
            //Do nothing
        }

        this.getGtType().then(() => {
            this.initUISortingOptions();
            this.loadGtMasterIdentificationData();
        });
    }

    formatFrequencyType () {
        //Some records have frequency type in all upper case. If we don't conver it than it  will be displayed blank in screen
        if (this.domain.gtMaster) {
            this.domain.gtMaster.frequencyType = this.capitalizeFirstLetter(this.domain.gtMaster.frequencyType);
        }
    }

    capitalizeFirstLetter (s) {
        if (typeof s !== 'string') {
            return '';
        }
        if (s) {
            s = s.toLowerCase();
            if (s.length > 1) {
                return s.charAt(0).toUpperCase() + s.slice(1);
            } else {
                return s.charAt(0).toUpperCase();
            }
        } else {
            return s;
        }
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsGTDrawer = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateGtType(self);
            },
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateGtType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateGtType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        if (!this.userData.isWebAdmin  || !this.isFromGtMasterUIConfig || !this.gttypedomain || this.gttypedomain.screenIsViewOnly) {
            this.sortableOptionsGTDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
        }
    }

    saveData() {
        if (this.validateRequiredFields()) {
            this.saveGtMasterDataToDb();
        }
    }

    updateViews() {
        $log.info('updateViews');
        this.formatDate();
        this.populateCodes();
        this.domain.gtMasterOrig = angular.copy(this.domain.gtMaster);
        this.assignViewDataSources(this.criticalView, this.GTDrawerView);
        setTimeout(() => {
            this.scope.$apply();
        });
    }

    cancelData() {
        this.domain.gtMaster = angular.copy(this.domain.gtMasterOrig);
        this.formatFrequencyType();
        this.domain.isGtMasterUpdating = false;
        this.domain.newRecord = false;
        this.domain.gtMaster.siteCodeList = [];
        this.updateSiteCode();
        this.updateViews();
        // this.$state.go('app.nonconformance.chlist');
        // super.navigateToPage('chlist');
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection = [ this.criticalView, this.GTDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        if (this.domain.gtMaster.message) {
            this.warningMessage = this.domain.gtMaster.message;
            angular.element('#warningMessGTMasterIdentification').modal('show');
        }
    }

    setIsStatusViewOnly(disabled) {
        this.isStatusViewOnly = disabled;
        if (this.isStatusViewOnly) {
            if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
                super.unlockGtMaster(this.domain.gtMaster.toolNum);
            }
        }
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || super.objectIsEmpty(this.domain.gtMaster);
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    isElementValid(element) {
        $log.info("isElementValid --> " + element);

        if (element.isRequired &&
            ((element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.domain.gtMaster[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.domain.gtMaster[element.bindValue] == undefined || this.domain.gtMaster[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && this.domain.gtMaster[element.bindValue] < element.minimum)
                    )))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID] || element.label);
                this.focusId = element.id;
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
    }

    validateRequiredFields() {
        this.validData = true;
        this.focusId = "";
        let self = this;

        self.criticalView.forEach(function (element) {
            self.isElementValid(element);
        });

        if (!this.validData) {
            angular.element('#warningMessGTMasterIdentification').modal('show');
            return false;
        }

        if (!this.domain.gtMaster.toolNum) {
            this.warningMessage = this.vari[0].TOOL_NUM_REQUIRED;
            angular.element('#warningMessGTMasterIdentification').modal('show');
            return false;
        }

        return true;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        let self = this;
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let gtType = this.$state.current.name.includes('gttypeuiconfig') ? this.gttypedomain.gtType : this.gtType;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.currentScreenName,
                //"typeCode": this.gtType.gtType,
                "typeCode":     gtType.gtype,
                "typeRev":      1,   //GT Master record is not tied to GT type hence use static value for saving UI layout
                "businessUnit": gtType.businessUnit
            };
            super.loadUILayout(params, true).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.GTDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.GTDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.GTDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.gtType.gtType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.GTDrawerView);
                let combinedArrayOfAllSection = [ this.criticalView, this.GTDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();
                if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
                    if (!this.getIsStatusViewOnly()) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(this.domain.gtMaster.toolNum).then(data => {
                            if (!this.objectIsEmpty(data)) {
                                if (data.message) {
                                    this.warningMessage = this.getVariMessage(data.message);
                                    angular.element('#warningMessGTMasterIdentification').modal('show');
                                } else if (data.isLocked && this.domain.lockedByOther) {
                                    this.setScreenViewOnly(false);
                                    if (data.lockedBy != this.userData.loginId) {
                                        this.warningMessage = this.generateRecordLockInfoMessage(data);
                                        angular.element('#warningMessGTMasterIdentification').modal('show');
                                    }
                                } else {
                                    if (this.notificationService) {
                                        this.notificationService.subscribe("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this);
                                    }
                                }
                            }
                        });
                    }
                }
                this.enableDisableFields();
                if (this.isFromGtMasterUIConfig) {
                    this.uiConfigSetup(); //Only for GtType maintenance
                    if (!this.gttypedomain || this.gttypedomain.screenIsViewOnly) {
                        this.disableValidationIcons(this.criticalView);
                        this.disableValidationIcons(this.GTDrawerView);
                    }
                }
                this.loadCustomElementsData();
                this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    setAccess() {
        if (this.isFromGtMasterUIConfig) {
            //this.setIsStatusViewOnly(true);
            this.setScreenViewOnly();
        } else {
            if (this.tabViewOnly || this.domain.isGtMasterRecReadOnly) {
                this.setScreenViewOnly();
            }
        }
    }

    /** Set element state based on CH type */
    setElementState(element, readOnlyValue, validateValue, forceRequired) {
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = this.tabViewOnly;
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccess;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.GTDrawerView.length; i++) {
                let hiddenElement = this.GTDrawerView[i];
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
                this.GTDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        let gtPwadmin = this.userData.gtData.gtPwadmin || {};
        let gtType =  this.isFromGtMasterUIConfig ? this.gttypedomain.gtType : this.gtType;
        this.setElementState("commRefNum", "F", gtType.procedureValidate, "F");
        this.setElementState("toolFamily", "F", gtType.toolFamilyValidate, "F");
        this.setElementState("passFail", gtPwadmin.allowEditCalPf == 'T' ? "F" : "T", "O", "F");
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for GtType setup, it doesn't update the actual value in GtType object. So we have to manualy update the GtType in domain object */
    updateGtType(scope) {
        let self = scope;
        if (self.gttypedomain && self.gttypedomain.screenIsViewOnly == false) {
            self.updateCustomElementValidations(self);
            self.gttypedomain.gtType.toolFamilyValidate = self.lookUpUIElementById.toolFamily.validationType;
            self.gttypedomain.gtType.procedureValidate = self.lookUpUIElementById.commRefNum.validationType;
            self.gttypedomain.setRecordEdited();
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.GTDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the gtType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.GTDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateGtType);
    }

    assignViewDataSources(criticalView, GTDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(GTDrawerView);
    }

    dataModified() {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum && !this.dataLoading && !this.getIsStatusViewOnly()) {
            this.domain.recordIsEdited();
            super.lockGtMaster(this.domain.gtMaster.toolNum);
        }
    }

    defaultUiFields() {
        this.GTDrawerView = [

        ];

        this.criticalView = [
            {
                "id":                      "commRefNum",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROCEDURE_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "commRefNum",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openProcedureCodeFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               "81",
                "helpdoc_key":             "PROCEDURE_CODE"
            },
            {
                "id":                      "calIntOrExt",
                "elementType":             "dropdown",
                "displayLabelID":          "CALIBRATE_INTERNAL_EXTERNAL",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       this.calibrateCateogory,
                "bindValue":               "calIntOrExt",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CALIBRATION_INTERNAL_EXTERNAL"
            },
            {
                "id":                      "frequency",
                "elementType":             "number",
                "displayLabelID":          "CURRENT_FREQUENCY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "frequency",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CURRENT_FREQUENCY"
            },
            {
                "id":                      "origFrequency",
                "elementType":             "number",
                "displayLabelID":          "ORIGINAL_FREQUENCY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "origFrequency",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ORIGINAL_FREQUENCY"
            },
            {
                "id":                      "frequencyType",
                "elementType":             "dropdown",
                "displayLabelID":          "FREQUENCY_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       this.freqTypeList,
                "bindValue":               "frequencyType",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "FREQUENCY_TYPE"
            },
            {
                "id":                      "lastCalDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_LAST_CALIBRATED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "lastCalDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_LAST_CALIBRATION"
            },
            {
                "id":                      "calDueDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_NEXT_CALIBRATION_DUE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              this.domain.gtType.lockCalDueMaint == 'T',
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "calDueDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_NEXT_CALIBRATION_DUE"
            },
            {
                "id":                      "calUses",
                "elementType":             "number",
                "displayLabelID":          "USES_SINCE_LAST_CALIBRATION_INSPECTION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "calUses",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "USES_SINCE_LAST_CALIB_INSP"
            },
            {
                "id":                      "totalNumUses",
                "elementType":             "number",
                "displayLabelID":          "TOTALUSES_TO_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "totalNumUses",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TOTAL_USES_TO_DATE"
            },
            {
                "id":                      "certificateNum",
                "elementType":             "input",
                "displayLabelID":          "CERTIFICATION_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "certificateNum",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "30",
                "helpdoc_key":             "CERTIFICATE_NUMBER"
            },
            {
                "id":                      "freqChangeDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_FREQUENCY_CHANGED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "freqChangeDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_FREQUENCY_CHANGED"
            },
            {
                "id":                      "vnumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CALIBRATION_SUPPLIER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "vnumber",
                "ngChangeEventName":       "supplierUpdated",
                "ngClickEventName":        "openSupplierFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "supplierDrillDownOpen",
                "maxlength":               "30",
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       "siteCodeList",
                "bindValue":               "siteCode",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "calibrationCost",
                "elementType":             "number",
                "displayLabelID":          "CALIBRATION_COST",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "calibrationCost",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CALIBRATION_COST"
            },
            {
                "id":                      "toolFamily",
                "elementType":             "searchableinput",
                "displayLabelID":          "ASSET_FAMILY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "toolFamily",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openAssetFamilyFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               80,
                "helpdoc_key":             "ASSET_FAMILY"
            },
            {
                "id":                      "passFail",
                "elementType":             "dropdown",
                "displayLabelID":          "PASS_OR_FAIL",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       this.passFailList,
                "bindValue":               "passFail",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PASS_OR_FAIL_CODE"
            },
            {
                "id":                      "useAsFreqAdj",
                "elementType":             "checkbox",
                "displayLabelID":          "USE_AS_AUTOMATIC_FREQUENCY_ADJUSTMENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "useAsFreqAdj",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "USE_AUTOMATIC_FREQ_ADJ"
            },
        ];
        if (this.isFromGtMasterUIConfig && this.gttypedomain) {
            [ ...this.criticalView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "gttypedomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadGtMasterIdentificationData() {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CH information to the UI: Fields, grids and the CH Objective attachment bar. */
    bindDataToScreen() {
        this.populateCodes();
        // getDefaultContacts
        if (this.userData.restrictSupplier) {
            this.domain.gtMaster.businessUnit = this.userData.businessUnit;
            this.getDefaultContacts();
        }
        this.formatDate();
        if (this.domain.gtMaster.vnumber) {
            this.validateSupplierAndGetSiteCodes().then(() => {
                this.loadUILayout();
            });
        } else {
            this.loadUILayout();
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.domain.gtMaster.lastCalDate = this.frmtDateToDate(this.domain.gtMaster.lastCalDate);
        this.domain.gtMaster.calDueDate = this.frmtDateToDate(this.domain.gtMaster.calDueDate);
        this.domain.gtMaster.freqChangeDate = this.frmtDateToDate(this.domain.gtMaster.freqChangeDate);
    }

    populateCodes() {
        if (!this.domain.gtMaster) {
            return;
        }
        this.getAssetClassificationList();
        this.getFedSupplyCodeList();
        this.getFedSupplyClassificationList();
        this.getSecurityClassificationList();
    }

    getCurrentDate() {
        let currentDate = new Date();
        return currentDate;
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        //First save CH Type then use new revision of CH type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveGtType().then(success => {
        //     if (success) {
        this.updateRecordsToElementsRelation();
        let gtType = this.gttypedomain.gtType.gtype;
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let GTDrawerView = this.getViewWithoutDataSources(this.GTDrawerView);

        let uiLayout = { "criticalView": criticalView, "adminDrawerView": GTDrawerView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.currentScreenName,
            "typeCode":     gtType,
            "typeRev":      1,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element('#warningMessGTMasterIdentification').modal('show');
            }
        });
        //     }
        // });
    }

    getCurrentDBTime() {
        this.dataService.getCurrentDBTime().then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessGTMasterIdentification').modal('show');
            } else {
                if (data.currentDate) {
                    return data.currentDate;
                }
            }
        });
    }

    warningClickOk() {
        this.doFocus();
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (this.domain.gtMaster) {
            switch (eventType) {
                case "stateChange":
                    if (event) {
                        if ((this.domain.recordEdited && this.domain.gtMaster && this.domain.gtMaster.toolNum &&
                                (this.getGoingToState() != "app.gtmaster.gtmasterpropertyrecord") &&
                                (this.getGoingToState() != "app.gtmaster.gtmastercalibration") &&
                                (this.getGoingToState() != "app.gtmaster.gtmasteridentification")) ||
                                (this.gttypedomain && !this.gttypedomain.saveDataDisable)) {
                            this.goingToStateWithoutSaving = super.getGoingToState();
                            event.preventDefault();
                            doLogout = false;
                            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                            angular.element('#warningMessGTMasterIdentification').modal('show');
                            break;
                        }
                    }
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    this.checkNotGoingToLockedState();
                    doLogout = false;
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    $log.info("unloadHandler");
                    super.cleanup();
                    if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
                        this.saveGtMasterDataToDb(true);
                        super.unlockGtMaster(this.domain.gtMaster.toolNum);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    openProcedureCodeFindForm() {
        this.findFormLoaded.procedureCodeFindForm = true;
        this.timeout(() => {
            angular.element('#ProcedureCodeQuery').modal('show');
            openProcedureCodeFindForm(this);
        }, 0);
    }

    procedureCodeFindFormGridClickOK(selectedRow) {
        this.domain.gtMaster.commRefNum = selectedRow[0].commRefNum;
        this.dataModified();
        angular.element('#ProcedureCodeQuery').modal('hide');
    }

    openAssetFamilyFindForm() {
        this.findFormLoaded.assetFamilyFindForm = true;
        this.timeout(() => {
            angular.element('#assetFamilyQuery').modal('show');
            openAssetFamilyFindForm(this);
        }, 0);
    }

    assetFamilyFindFormGridClickOK(selectedRow) {
        this.domain.gtMaster.toolFamily = selectedRow[0].toolFamily;
        this.dataModified();
        angular.element('#assetFamilyQuery').modal('hide');
    }

    openSupplierFindForm() {
        this.findFormLoaded.supplierFindForm = true;
        this.timeout(() => {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }, 0);
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.domain.gtMaster.vnumber = selectedRow.supplierNumber;
            this.supplierUpdated();
        }
        angular.element('#supplierQuery').modal('hide');
    }

    supplierUpdated() {
        this.dataModified();
        this.updateSiteCode();
    }

    updateSiteCode() {
        if (this.domain.gtMaster && this.domain.gtMaster.vnumber) {
            this.domain.gtMaster.siteCodeList = [];
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.domain.gtMaster.vnumber
        };
        return this.dataService.getSupplierName(params).then(data => {
            this.domain.gtMaster.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
            if (this.domain.gtMaster.siteCodeList && this.domain.gtMaster.siteCode && this.domain.gtMaster.siteCodeList.indexOf(this.domain.gtMaster.siteCode) < 0) {
                this.domain.gtMaster.siteCode = "";
            }
        });
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.gtMaster.vnumber, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.domain.gtMaster.siteCode);
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            // this.findFormLoaded.infoDrillDownForm = true;
            // this.timeout(() => {
            showInfoDrilldown(this, caption, params);
            // }, 0);
        }
    }
}

export default GTMasterCalibrationController;
