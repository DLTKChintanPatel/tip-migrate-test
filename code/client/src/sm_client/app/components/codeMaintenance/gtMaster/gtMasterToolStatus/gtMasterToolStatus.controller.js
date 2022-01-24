// LINT_TAG 223598A526E3B9C8A298CBFDE1FF01F7F3E3710CE0F8A525AFD83AB33B15A8B2
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';
import { openCriticalityCodeFindForm } from '../../../common/criticalityCodeFindForm/criticalityCodeFindForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openAssetLimitaionFindForm } from '../../../common/assetLimitaionFindForm/assetLimitaionFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { openZoomMemoForm } from '../../../common/zoomMemoForm/zoomMemoForm.controller';
import lodash from 'lodash';

/* grid column*/
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class GTMasterToolStatusController extends GTMasterController {
    constructor(gtMasterToolStatusService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterToolStatusService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.timeout = $timeout;
        this.stateName = $state.current.name;
        this.fromState = $stateParams.fromState;
        this.gtMasterToolStatusService = gtMasterToolStatusService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;
        this.warningMessOkClickAction = null;
        this.priorityList = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
        this.findFormLoaded = {};
        this.currentScreenName = 'gtMasterToolStatus';
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsToolStatus232");
        let self = this;

        if (this.$state.current.name.includes('gttypeuiconfig')) {
            this.isFromGtMasterUIConfig = true;
            this.gttypedomain = gttypedomain;
            this.gtType = gttypedomain.gtType;
            this.setLanguageFromUiConfiguration();
        } else {
            this.isFromGtMasterUIConfig = false;
            if (this.domain.isAuthorizedAccess) {
                this.validateGtUnAuthorizedAccess("GTtsToolStatus232");
            }
        }

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.domain.gtMaster);
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.loadGtMasterIdentificationData();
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
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                self.goingToStateWithoutSaving = self.getGoingToState();
                $log.info("goingtostate=", self.getGoingToState());
                if ((self.getGoingToState() == "app.gtmaster.gtmasteridentification") ||
                    (self.getGoingToState() == "app.gtmaster.gtmastercalibration")) {
                    //Allow user to navigate
                } else {
                    event.preventDefault();
                    self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                    angular.element('#warningMessGTMasterIdentification').modal('show');
                }
            }
        } );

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
        this.initAttachmentBars();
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
        this.sortableOptionsCalibrationDueView = {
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
                    this.calibrationDueView.map(function (i) {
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
        this.sortableOptionsCommentView = {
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
                    this.commentView.map(function (i) {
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

        this.sortableOptionsSfeMaterialView = {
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
                    this.sfeMaterialView.map(function (i) {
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

        if (this.userData.isWebAdmin == false || !this.isFromGtMasterUIConfig || !this.gttypedomain || this.gttypedomain.screenIsViewOnly) {
            this.sortableOptionsGTDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsCalibrationDueView = {
                "disabled": true,
            };
            this.sortableOptionsSfeMaterialView = {
                "disabled": true,
            };
            this.sortableOptionsCommentView = {
                "disabled": true,
            };
        }
    }

    initAttachmentBars () {
        this.commentAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.commentAttachSettings );
    }

    saveData() {
        if (this.validateRequiredFields()) {
            this.saveGtMasterDataToDb();
        }
    }

    updateViews() {
        $log.info('updateViews');
        this.formatDate();
        this.loadCommentData();
        // this.populateCodes(this.lookUpUIElementById); //TODO
        this.domain.gtMasterOrig = angular.copy(this.domain.gtMaster);
        this.commentAttachSettings.attachmentGrp = this.domain.gtMaster.toolLimitationAttachGrp;
        this.assignViewDataSources(this.criticalView, this.calibrationDueView, this.commentView, this.GTDrawerView, this.sfeMaterialView);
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
        let combinedArrayOfAllSection = [ this.criticalView, this.calibrationDueView, this.commentView, this.GTDrawerView, this.sfeMaterialView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        this.commentAttachSettings.isViewOnly = true;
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
                this.notificationService.unsubscribe("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this);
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

        self.commentView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.calibrationDueView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.sfeMaterialView.forEach(function (element) {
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
        if (this.domain.gtMaster.recalcCalDue === "T" && this.domain.gtMaster.calDueDate == null) {
            this.warningMessage = this.vari[0].DATE_NEXT_DUE_NEEDED_FOR_ASSET_STATUS;
            angular.element('#warningMessGTMasterIdentification').modal('show');
            return false;
        }

        return true;
    }

    loadCommentData() {
        if ( this.domain.gtMaster && this.domain.gtMaster.toolLimitationMtsn > 0 && this.domain.gtMaster.toolLimitationMtsn != this.domain.gtMaster.toolLimitationMtsnLoaded ) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         this.domain.gtMaster.toolLimitationMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        this.domain.gtMaster.toolLimitationComments = data.data.text;
                        this.domain.gtMaster.toolLimitationMtsnLoaded = angular.copy(memoRequestDto.mtsn);
                    });
            } else {
                this.domain.gtMaster.toolLimitationComments = "";
            }
        }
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
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.calibrationDueView, uiLayoutObj.commentView, uiLayoutObj.adminDrawerView, uiLayoutObj.sfeMaterialView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.calibrationDueView, this.commentView, this.GTDrawerView, this.sfeMaterialView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.calibrationDueView) {
                            this.calibrationDueView = this.mergeUiLayout(uiLayoutObj.calibrationDueView, this.calibrationDueView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.commentView) {
                            this.commentView = this.mergeUiLayout(uiLayoutObj.commentView, this.commentView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.GTDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.GTDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.sfeMaterialView) {
                            this.sfeMaterialView = this.mergeUiLayout(uiLayoutObj.sfeMaterialView, this.sfeMaterialView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.gtType.gtype);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.calibrationDueView, this.commentView, this.GTDrawerView, this.sfeMaterialView);
                let combinedArrayOfAllSection = [ this.criticalView, this.calibrationDueView, this.commentView, this.GTDrawerView, this.sfeMaterialView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();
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
                this.enableDisableFields();
                if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
                    if (this.notificationService) {
                        this.notificationService.subscribe("GT" + this.domain.currentSelectedRecord.toolNum + this.userData.businessUnit, this);
                    }
                }
                $('#toolLimitationComments').attr('contenteditable', !this.lookUpUIElementById["toolLimitationComments"].isReadOnly);
                $('#transOutDisplayMessage').attr('contenteditable', !this.lookUpUIElementById["transOutDisplayMessage"].isReadOnly);

                if (this.isFromGtMasterUIConfig) {
                    this.uiConfigSetup(); //Only for GtType maintenance
                    if (!this.gttypedomain || this.gttypedomain.screenIsViewOnly) {
                        this.disableValidationIcons(this.criticalView);
                        this.disableValidationIcons(this.calibrationDueView);
                        this.disableValidationIcons(this.commentView);
                        this.disableValidationIcons(this.GTDrawerView);
                        this.disableValidationIcons(this.sfeMaterialView);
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
        this.calibrationDueView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.commentView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.sfeMaterialView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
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
                this.calibrationDueView = this.calibrationDueView.filter(function (el) {
                    return el.id != element;
                });
                this.commentView = this.commentView.filter(function (el) {
                    return el.id != element;
                });
                this.sfeMaterialView = this.sfeMaterialView.filter(function (el) {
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
        this.setElementState("gtStatusCode", "F", gtType.statusValidate, "F");
        // this.setElementState("locationCode", "F", gtType.issuedToValidate, "F");
        this.setElementState("dueDate", gtPwadmin.allowEditDueDate == 'T' ? 'F' : 'T', "O", "F");
        //according to Jim and req on issue 37808 recalcCaldue should always be read only
        //this.setElementState("recalcCalDue", gtPwadmin.allowMaintainRecalcStatus == 'T' ? 'F' : 'T', "O", "F");
        this.setElementState("recalcCalStatusDate", gtPwadmin.allowEditRecalcDueDate == 'T' ? 'F' : 'T', "O", "F");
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
            //does not seem to have any validations
            self.gttypedomain.gtType.statusValidate = self.lookUpUIElementById.gtStatusCode.validationType;
            self.gttypedomain.setRecordEdited();
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.calibrationDueView, this.commentView, this.GTDrawerView, this.sfeMaterialView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the gtType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.calibrationDueView, this.commentView, this.GTDrawerView, this.sfeMaterialView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateGtType);
    }

    assignViewDataSources(criticalView, calibrationDueView, commentView, GTDrawerView, sfeMaterialView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(calibrationDueView);
        this.assignUILayoutDataSources(commentView);
        this.assignUILayoutDataSources(GTDrawerView);
        this.assignUILayoutDataSources(sfeMaterialView);
    }

    dataModified() {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum && !this.getIsStatusViewOnly()) {
            this.domain.recordIsEdited();
            super.lockGtMaster(this.domain.gtMaster.toolNum);
        }
    }

    defaultUiFields() {
        this.GTDrawerView = [

        ];

        this.criticalView = [
            {
                "id":                      "gtStatusCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "ASSET_STATUS",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       "assetStatusList",
                "bindValue":               "gtStatusCode",
                "codePropertyName":        "gtStatusCode",
                "descriptionPropertyName": "statusDesc",
                "ngChangeEventName":       "gtStatusCodeUpdated",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "ASSET_STATUS"
            },
            {
                "id":                      "statusCodeLogin",
                "elementType":             "input",
                "displayLabelID":          "STATUS_REVISED_BY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "statusCodeLogin",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "statusCodeLoginDrillDownOpen",
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "statusCodeDate",
                "elementType":             "input",
                "displayLabelID":          "DATE_STATUS_REVISED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "statusCodeDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_STATUS_CHANGED_REVISED"
            },
            {
                "id":                      "toolCriticalityCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "TOOL_CRITICALITY_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "toolCriticalityCode",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openCriticalityCodeFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "CRITICALITY_CODE"
            },
            {
                "id":                      "toolLimitationCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "TOOL_LIMITATION_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "maxlength":               15,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "toolLimitationCode",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "assetLimitaionQuery",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TOOL_LIMITATION_CODE"
            },
            {
                "id":                      "locationCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "locationCode",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openLocationFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "60",
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "dueDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_EXPECTED_RETURN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "dueDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXPECTED_RETURN"
            },
            {
                "id":                      "priority",
                "elementType":             "dropdown",
                "displayLabelID":          "PRIORITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       this.priorityList,
                "bindValue":               "priority",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY"
            },
            {
                "id":                      "transOutDisplayMessage",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "DISPLAY_THE_FOLLOWING_MESSAGE_ON_CHECK_TRANSFER_OUT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   "col-xs-6 col-sm-6 col-md-6",
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "transOutDisplayMessage",
                "ngChangeEventName":       "updateCommentText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isSummaryElement":        true,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ];

        this.calibrationDueView = [
            {
                "id":                      "recalcCalDue",
                "elementType":             "checkbox",
                "displayLabelID":          "RECALCULATED_CALIBRATION_DUE_DATE_OUT_TRANSACTIONS",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "recalcCalDue",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECALCULATE_CALDUEDATE"
            },
            {
                "id":                      "recalcCalStatusDate",
                "elementType":             "date",
                "displayLabelID":          "RECALCULATE_CALIBRATION_STATUS_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "max":                     this.getCurrentFrmtDate(),
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "recalcCalStatusDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECALCULATE_CALDUEDATE"
            }
        ];

        this.commentView = [
            {
                "id":                      "toolLimitationComments",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "TOOL_LIMITATION_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   "col-xs-6 col-sm-6 col-md-6",
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "toolLimitationComments",
                "attachmentSettingsName":  "commentAttachSettings",
                "attachmentSaveEventName": "saveCommentAttachments",
                "ngChangeEventName":       "updateCommentText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
        ];
        this.sfeMaterialView = [
            {
                "id":                      "setAllocMatCureOnOpComp",
                "elementType":             "checkbox",
                "displayLabelID":          "RECORDING_OF_THIS_ASSET_IN_SFE_WILL_SET_ALLOCATED_MATERIAL_TO_BE_CURED_UPON_OP_COMPLETION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "setAllocMatCureOnOpComp",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "initMachHandlExpInSfe",
                "elementType":             "checkbox",
                "displayLabelID":          "RECORDING_OF_THIS_ASSET_IN_SFE_INITS_MECHANICAL_HANDLING_LIFE_EXPIRATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "initMachHandlExpInSfe",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
        ];
        if (this.isFromGtMasterUIConfig && this.gttypedomain) {
            [ ...this.criticalView,
                ...this.calibrationDueView,
                ...this.commentView,
                ...this.sfeMaterialView,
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
        this.domain.gtMaster.dueDate = this.frmtDateToDate(this.domain.gtMaster.dueDate);
        this.domain.gtMaster.recalcCalStatusDate = this.frmtDateToDate(this.domain.gtMaster.recalcCalStatusDate);
    }

    populateCodes() {
        if (!this.domain.gtMaster) {
            return;
        }
        this.getAssetStatusList();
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
        let calibrationDueView = this.getViewWithoutDataSources(this.calibrationDueView);
        let commentView = this.getViewWithoutDataSources(this.commentView);
        let GTDrawerView = this.getViewWithoutDataSources(this.GTDrawerView);
        let sfeMaterialView = this.getViewWithoutDataSources(this.sfeMaterialView);

        let uiLayout = { "criticalView": criticalView, "calibrationDueView": calibrationDueView, "commentView": commentView, "adminDrawerView": GTDrawerView, "sfeMaterialView": sfeMaterialView };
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

    updateCommentText () {
        this.domain.gtMaster.isToolLimitationCommentUpdated = true;
        this.dataModified();
    }

    saveCommentAttachments( attachmentGrp ) {
        this.domain.gtMaster.toolLimitationAttachGrp = attachmentGrp;
        this.domain.gtMaster.isToolLimitationAttachmentUpdated = true;
        this.dataModified();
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
                        if ((this.domain.recordEdited && this.domain.gtMaster.toolNum) ||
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

    // openContractFindForm() {
    //     angular.element('#contractQuery').modal('show');
    //     openContractFindForm(this);
    // }

    // contractFindFormGridClickOK(selectedRow) {
    //     angular.element('#contractQuery').modal('hide');
    //     this.domain.gtMaster.owningContract = selectedRow[0].contract;
    // }

    // openCustomerFindForm() {
    //     angular.element('#customerQuery').modal('show');
    //     openCustomerFindForm(this);
    // }

    // customerFindFormGridClickOK(selectedRow) {
    //     angular.element('#customerQuery').modal('hide');
    //     this.domain.gtMaster.owningOrganization = selectedRow[0].customer;
    //     this.dataModified();
    // }

    openDepartmentFindForm() {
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
    }

    openCriticalityCodeFindForm() {
        this.findFormLoaded.criticalityCodeFindForm = true;
        this.timeout(() => {
            angular.element('#criticalityCodeQuery').modal('show');
            openCriticalityCodeFindForm(this);
        }, 0);
    }

    criticalityCodeFindFormGridClickOK(selectedRow) {
        this.domain.gtMaster.toolCriticalityCode = selectedRow[0].toolCriticalityCode;
        angular.element('#criticalityCodeQuery').modal('hide');
        this.dataModified();
    }

    openLocationFindForm() {
        this.findFormLoaded.locationFindForm = true;
        this.timeout(() => {
            angular.element( '#locationQuery' ).modal( 'show' );
            let findFormParams = {};
            findFormParams.moduleType = "GT";
            openLocationFindForm( this, findFormParams );
        }, 0);
    }

    locationFindFormGridClickOK(selectedRow) {
        this.domain.gtMaster.locationCode = selectedRow[0].locateCode;
        angular.element( '#locationQuery' ).modal( 'hide' );
        this.dataModified();
    }

    assetLimitaionQuery() {
        this.findFormLoaded.assetLimitationFindForm = true;
        this.timeout(() => {
            angular.element('#assetLimitaionQuery').modal('show');
            openAssetLimitaionFindForm(this);
        }, 0);
    }

    assetLimitaionFindFormGridClickOK(selectedRow) {
        this.domain.gtMaster.toolLimitationCode = selectedRow[0].toolLimitationCode;
        angular.element('#assetLimitaionQuery').modal('hide');
        this.dataModified();
    }

    statusCodeLoginDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.gtMaster.statusCodeLogin, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            // this.findFormLoaded.infoDrillDownForm = true;
            // this.timeout(() => {
            showInfoDrilldown(this, caption, params);
            // }, 0);
        }
    }

    getCurrentFrmtDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDateYyyyMmDd(currentDate);
        return currentDate;
    }
}

export default GTMasterToolStatusController;
