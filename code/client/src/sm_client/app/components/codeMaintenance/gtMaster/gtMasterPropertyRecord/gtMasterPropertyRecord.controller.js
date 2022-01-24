// LINT_TAG F57B732D9424905ECC96AFE90FA6C648CAC1474A4A5449EBD5F890F94C200072
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';
// import { openFedSupllyClassificationFindForm } from './../../../common/fedSupllyClassificationFindForm/fedSupllyClassificationFindForm.controller';
// import { openFedSupplyCodeFindForm } from './../../../common/fedSupllyCodeFindForm/fedSupllyCodeFindForm.controller';
// import { openAssetClassifictaionFindForm } from './../../../common/assetClasificationFindForm/assetClasificationFindForm.controller';
import { openCustomerFindForm } from './../../../common/customerFindForm/customerFindForm.controller';
import { openContractFindForm } from './../../../common/contractFindForm/contractFindForm.controller';
import { openDepartmentFindForm } from './../../../common/departmentFindForm/departmentFindForm.controller';
import lodash from 'lodash';

class GTMasterPropertyRecordController extends GTMasterController {
    constructor(gtMasterPropertyRecordService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterPropertyRecordService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.$state = $state;
        this.stateName = $state.current.name;
        this.fromState = $stateParams.fromState;
        this.gtMasterPropertyRecordService = gtMasterPropertyRecordService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.warningMessOkClickAction = null;
        this.findFormLoaded = {};
        this.currentScreenName = 'gtMasterPropertyRecord';
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsPropertyRecord232");

        if (this.$state.current.name.includes('gttypeuiconfig')) {
            this.isFromGtMasterUIConfig = true;
            this.gttypedomain = gttypedomain;
            this.gtType = gttypedomain.gtType;
            this.setLanguageFromUiConfiguration();
        } else {
            this.isFromGtMasterUIConfig = false;
            if (this.domain.isAuthorizedAccess) {
                this.validateGtUnAuthorizedAccess("GTtsPropertyRecord232");
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.domain.gtMaster);
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.updateViews();
        });
        $scope.$on( 'CANCEL_DATA_CHILD', function ( ) {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        } );

        $scope.$on( 'SAVE_DATA_GT_TYPE', function ( ) {
            self.saveConfiguration();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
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
        //             (self.getGoingToState() == "app.gtmaster.gtmastercalibration")) {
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
        } else if (this.domain.newRecord == true && (!this.domain.gtMaster || !this.domain.gtMaster.isInitilized)) {
            this.domain.gtMaster = {};
        } else if (this.domain.currentSelectedRecord && (this.domain.recordEdited == true || this.domain.newRecord == true)) {
            //Do nothing
        }

        this.getGtType().then(() => {
            this.initUISortingOptions();
            this.loadGtMasterIdentificationData();
        });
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
        this.sortableOptionsContractView = {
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
                    this.contractView.map(function (i) {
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
        this.sortableOptionsInventoryView = {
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
                    this.inventoryView.map(function (i) {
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
            this.sortableOptionsContractView = {
                "disabled": true,
            };
            this.sortableOptionsInventoryView = {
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
        // this.populateCodes(this.lookUpUIElementById); //TODO
        this.domain.gtMasterOrig = angular.copy(this.domain.gtMaster);
        this.assignViewDataSources(this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView);
    }

    cancelData() {
        this.domain.gtMaster = angular.copy(this.domain.gtMasterOrig);
        this.domain.isGtMasterUpdating = false;
        this.domain.newRecord = false;
        this.updateViews();
        // this.$state.go('app.nonconformance.chlist');
        super.navigateToPage('chlist');
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection = [ this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView ];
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

        self.inventoryView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.contractView.forEach(function (element) {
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
                "typeCode":     gtType.gtype,
                "typeRev":      1,   //GT Master record is not tied to GT type hence use static value for saving UI layout
                "businessUnit": gtType.businessUnit
            };
            super.loadUILayout(params, true).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.contractView, uiLayoutObj.inventoryView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.contractView) {
                            this.contractView = this.mergeUiLayout(uiLayoutObj.contractView, this.contractView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.inventoryView) {
                            this.inventoryView = this.mergeUiLayout(uiLayoutObj.inventoryView, this.inventoryView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.GTDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.GTDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.gtType.gtype);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView);
                let combinedArrayOfAllSection = [ this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView ];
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
                        this.disableValidationIcons(this.inventoryView);
                        this.disableValidationIcons(this.contractView);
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
        this.contractView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.inventoryView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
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
                this.contractView = this.contractView.filter(function (el) {
                    return el.id != element;
                });
                this.inventoryView = this.inventoryView.filter(function (el) {
                    return el.id != element;
                });
                this.GTDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        let gtPwadmin =  this.userData.gtData.gtPwadmin || {};
        let isContractFieldsReadonly = gtPwadmin.editContractFields == 'T' ? 'F' : 'T';
        let isInventoryFieldsReadonly = gtPwadmin.editInventoryFields == 'T' ? 'F' : 'T';
        let gtType =  this.isFromGtMasterUIConfig ? this.gttypedomain.gtType : this.gtType;
        this.setElementState("fedSupplyClass", "F", gtType.fedSupplyClassValidate, "F");
        this.setElementState("fedSupplyCode", "F", gtType.fedSupplyCodeValidate, "F");
        this.setElementState("owningDepartment", isContractFieldsReadonly, "O", "F");
        this.setElementState("contractAuthDoc", isContractFieldsReadonly, "O", "F");
        this.setElementState("owningOrganization", isContractFieldsReadonly, "O", "F");
        this.setElementState("contractPostDate", isContractFieldsReadonly, "O", "F");
        this.setElementState("contractAuthDate", isContractFieldsReadonly, "O", "F");
        this.setElementState("owningContract", (isContractFieldsReadonly == 'T' || gtType.editContract == 'F') ? 'T' : 'F', gtType.contractValidate, "F");
        this.setElementState("invDate", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("invPostDate", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("invRefDoc", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("invRefDocDate", isInventoryFieldsReadonly, "O", "F");
        // this.setElementState("invLastAccounted", isContractFieldsReadonly, "O", "F");
        this.setElementState("toolClass", "F", gtType.toolClassValidate, "F");
        this.setElementState("invLastAccounted", gtPwadmin.allowEditInvLastAccounted == 'T' ? 'F' : 'T', "O", "F");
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
            self.gttypedomain.gtType.toolClassValidate = self.lookUpUIElementById.toolClass.validationType;
            self.gttypedomain.gtType.fedSupplyCodeValidate = self.lookUpUIElementById.fedSupplyCode.validationType;
            self.gttypedomain.gtType.fedSupplyClassValidate = self.lookUpUIElementById.fedSupplyClass.validationType;

            self.gttypedomain.setRecordEdited();
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the gtType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateGtType);
    }

    assignViewDataSources(criticalView, contractView, inventoryView, GTDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(contractView);
        this.assignUILayoutDataSources(inventoryView);
        this.assignUILayoutDataSources(GTDrawerView);
    }

    dataModified() {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum && !this.dataLoading && !this.getIsStatusViewOnly()) {
            this.domain.recordIsEdited();
            super.lockGtMaster(this.domain.gtMaster.toolNum);
        }
    }

    updateExtendedCost() {
        if (!this.dataLoading) {
            if (this.domain.gtMaster.cost && this.domain.gtMaster.toolQuantity) {
                this.domain.gtMaster.extendedCost = this.domain.gtMaster.cost * this.domain.gtMaster.toolQuantity;
            } else {
                this.domain.gtMaster.extendedCost = null;
            }
            this.domain.recordIsEdited();
        }
    }

    defaultUiFields() {
        this.GTDrawerView = [

        ];

        this.criticalView = [
            {
                "id":                      "unitOfMeasure",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "UNIT_OF_MEASURE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "unitOfMeasure",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "UNIT_OF_MEASURE"
            },
            {
                "id":                      "weight",
                "elementType":             "input",
                "displayLabelID":          "WEIGHT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "weight",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "WEIGHT"
            },
            {
                "id":                      "toolClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "ASSET_CLASSIFICATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       "assetClassificationList",
                "bindValue":               "toolClass",
                "codePropertyName":        "toolClass",
                "descriptionPropertyName": "toolClassDesc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "ASSET_CLASSIFICATION"
            },
            {
                "id":                      "natoStockroomNumber",
                "elementType":             "input",
                "displayLabelID":          "NATO_STOCK_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "natoStockroomNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NATO_STOCK_NUMBER"
            },
            {
                "id":                      "loantype",
                "elementType":             "input",
                "displayLabelID":          "UK_MD_LOAN_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "loantype",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "UK_MD_LOAN_TYPE"
            },
            {
                "id":                      "industrialSecClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "INDUSTRIAL_SECURITY_CLASSIFICATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       "securityClassificationList",
                "bindValue":               "industrialSecClass",
                "codePropertyName":        "industrialSecClass",
                "descriptionPropertyName": "industrialSecClassDesc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INDUSTRIAL_SECURITY_CLASSIFICATION"
            },
            {
                "id":                      "toolQuantity",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "toolQuantity",
                "ngChangeEventName":       "updateExtendedCost",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY"
            },
            {
                "id":                      "cost",
                "elementType":             "number",
                "displayLabelID":          "COST",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "cost",
                "ngChangeEventName":       "updateExtendedCost",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COST"
            },
            {
                "id":                      "extendedCost",
                "elementType":             "number",
                "displayLabelID":          "EXTENDED_COST",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "extendedCost",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "EXTENDED_COST"
            },
            {
                "id":                      "fedSupplyCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "FEDERAL_SUPPLY_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       "fedSupplyCodeList",
                "bindValue":               "fedSupplyCode",
                "codePropertyName":        "fedSupplyCode",
                "descriptionPropertyName": "fedSupplyCodeDesc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FEDERAL_SUPPLY_CODE"
            },
            {
                "id":                      "fedSupplyClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "FEDERAL_SUPPLY_CLASSIFICATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       "fedSupplyClassificationList",
                "bindValue":               "fedSupplyClass",
                "codePropertyName":        "fedSupplyClass",
                "descriptionPropertyName": "fedSupplyClassDesc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FEDERAL_SUPPLY_CLASSIFICATION"
            }
        ];

        this.contractView = [
            {
                "id":                      "owningContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "OWNING_CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "owningContract",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openOwningContractFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "OWNING_CONTRACT"
            },
            {
                "id":                      "owningDepartment",
                "elementType":             "searchableinput",
                "displayLabelID":          "OWNING_DEPARTMENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "owningDepartment",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openOwningDepartmentFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "OWNING_DEPARTMENT"
            },
            {
                "id":                      "contractAuthDoc",
                "elementType":             "input",
                "displayLabelID":          "AUTHORIZING_DOCUMENT_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "contractAuthDoc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "AUTHORIZING_DOCUMENT_NUMBER"
            },
            {
                "id":                      "owningOrganization",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "owningOrganization",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openCustomerFind",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                      "contractPostDate",
                "elementType":             "date",
                "displayLabelID":          "CONTRACT_POST_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "contractPostDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CONTRACT_POSTED"
            },
            {
                "id":                      "contractAuthDate",
                "elementType":             "date",
                "displayLabelID":          "CONTRACT_AUTH_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "contractAuthDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_AUTHORIZING_DOCUMENT"
            }
        ];

        this.inventoryView = [
            {
                "id":                      "invDate",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_OF_INVENTORY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "invDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_INVENTORY"
            },
            {
                "id":                      "invPostDate",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_INVENTORY_POSTED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "invPostDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_INVENTORY_POSTED"
            },
            {
                "id":                      "invRefDoc",
                "elementType":             "input",
                "displayLabelID":          "INVENTORY_AUTHORIZING_DOCUMENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "invRefDoc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INVENTORY_AUTHORIZING_DOCUMENT"
            },
            {
                "id":                      "invRefDocDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_AUTHORIZING_DOCUMENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "invRefDocDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_AUTHORIZING_DOCUMENT"
            },
            {
                "id":                      "invLastAccounted",
                "elementType":             "checkbox",
                "displayLabelID":          "ACCOUNT_DURING_LAST_INV",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "invLastAccounted",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ACCOUNT_DURING_LAST_INV"
            }
        ];
        if (this.isFromGtMasterUIConfig && this.gttypedomain) {
            [ ...this.criticalView,
                ...this.contractView,
                ...this.inventoryView,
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
        this.loadUILayout();
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.domain.gtMaster.contractAuthDate = this.frmtDateToDate(this.domain.gtMaster.contractAuthDate);
        this.domain.gtMaster.contractPostDate = this.frmtDateToDate(this.domain.gtMaster.contractPostDate);
        this.domain.gtMaster.invDate = this.frmtDateToDate(this.domain.gtMaster.invDate);
        this.domain.gtMaster.invRefDocDate = this.frmtDateToDate(this.domain.gtMaster.invRefDocDate);
        this.domain.gtMaster.invPostDate = this.frmtDateToDate(this.domain.gtMaster.invPostDate);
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
        let contractView = this.getViewWithoutDataSources(this.contractView);
        let inventoryView = this.getViewWithoutDataSources(this.inventoryView);
        let GTDrawerView = this.getViewWithoutDataSources(this.GTDrawerView);

        let uiLayout = { "criticalView": criticalView, "contractView": contractView, "inventoryView": inventoryView, "adminDrawerView": GTDrawerView };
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
        if (this.domain.currentSelectedRecord) {
            switch (eventType) {
                case "stateChange":
                    if (event) {
                        if ((this.domain.recordEdited && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum &&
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
                        this.notificationService.unsubscribe("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    openOwningContractFindForm() {
        this.findFormLoaded.contractFindForm = true;
        this.timeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        this.domain.gtMaster.owningContract = selectedRow[0].contract;
        this.dataModified();
    }

    openCustomerFind() {
        this.findFormLoaded.customerFindForm = true;
        this.timeout(() => {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        this.domain.gtMaster.owningOrganization = selectedRow[0].customer;
        this.dataModified();
    }

    openOwningDepartmentFindForm() {
        this.findFormLoaded.departmentFindForm = true;
        this.timeout(() => {
            angular.element('#departmentQuery').modal('show');
            openDepartmentFindForm(this);
        }, 0);
    }

    departmentFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.gtMaster.owningDepartment = selectedRows[0].deptNumber;
        }
        angular.element('#departmentQuery').modal('hide');
        this.dataModified();
    }

    // openFedSupplyCodeFindForm() {
    //     angular.element('#fedSupplyCodeFindFormQuery').modal('show');
    //     openFedSupplyCodeFindForm(this);
    // }

    // fedSupplyCodeFindFormGridClickOK(selectRow) {
    //     this.record.fedSupplyCode = selectRow[0].fedSupplyCode;
    //     angular.element('#fedSupplyCodeFindFormQuery').modal('hide');
    // }

    // openFedSupllyClassificationFindForm() {
    //     angular.element('#fedSupllyClassificationFindFormQuery').modal('show');
    //     openFedSupllyClassificationFindForm(this);
    // }

    // fedSupllyClassificationFindFormGridClickOK(selectRow) {
    //     this.record.fedSupplyClass = selectRow[0].fedSupplyClass;
    //     angular.element('#fedSupllyClassificationFindFormQuery').modal('hide');
    // }

    // openassetClassifictaionFindForm() {
    //     angular.element('#assetClassifictaionFindFormQuery').modal('show');
    //     openAssetClassifictaionFindForm(this);
    // }

    // assetClassifictaionFindFormGridClickOK(selectRow) {
    //     this.record.toolClass = selectRow[0].toolClass;
    //     angular.element('#assetClassifictaionFindFormQuery').modal('hide');
    // }
}

export default GTMasterPropertyRecordController;
