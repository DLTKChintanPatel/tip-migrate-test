// LINT_TAG FE3707377330C27A9B7F9C4E39BED850C08A1CDECC3A046D08191630A7E5F3F7
'use strict';
import GTMasterController from '../gtMaster.controller';
import $log from 'hlog';
import moment from 'moment';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openManufacturerFindForm } from '../../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openZoomMemoForm } from '../../../common/zoomMemoForm/zoomMemoForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPoNumberFindForm } from '../../../common/poNumberFindForm/poNumberFindForm.controller';
import lodash from 'lodash';

class GTMasterIdentificationController extends GTMasterController {
    constructor(gtMasterIdentificationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterIdentificationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.$state = $state;
        this.stateName = $state.current.name;
        this.fromState = $stateParams.fromState;
        this.gtMasterIdentificationService = gtMasterIdentificationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;
        this.dataLoading = false;
        this.warningMessOkClickAction = null;
        this.creationInitiated = $stateParams.creationInitiated;
        this.findFormLoaded = {};
        this.currentScreenName = 'gtMasterIdentification';
        let self = this;
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsFormView232");

        if (this.$state.current.name.includes('gttypeuiconfig')) {
            this.isFromGtMasterUIConfig = true;
            this.domain.initialize();
            this.gttypedomain = gttypedomain;
            this.gtType = gttypedomain.gtType;
            this.setLanguageFromUiConfiguration();
        } else {
            this.gtType = this.domain.gtType || {};
            this.isFromGtMasterUIConfig = false;
        }

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.domain.gtMaster);
        } );

        $scope.$on( 'CANCEL_DATA_CHILD', function ( ) {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        } );

        $scope.$on( 'SAVE_DATA_GT_TYPE', function ( ) {
            self.saveConfiguration();
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.populateCodes();
            self.formatDate(self);
            self.loadUILayout(self);
        });
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        } );
        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('GT_MASTER_PRINT_LABELS', () => {
            self.fetchLabels();
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });
        // $scope.$on( '$stateChangeStart', function ( event ) {
        //     if ( self.domain.recordEdited ) {
        //         self.goingToStateWithoutSaving = self.getGoingToState();
        //         $log.info("goingtostate=", self.getGoingToState());
        //         if ((self.getGoingToState() == "app.gtmaster.gtmasterpropertyrecord") ||
        //             (self.getGoingToState() == "app.gtmaster.gtmastercalibration") ||
        //             (self.getGoingToState() == "app.gtmaster.gtmasteridentification")) {
        //             //Allos user to navigate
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
        // if (this.domain.getGtType().gtType) {
        //     console.log("gtTypeObj: ", this.domain.getGtType());
        //     this.domain.newRecord = true;
        //     this.isTraceByNone = true;
        //     this.isTraceBySerial = false;
        //     super.emptyHeaderInfo(this.parentScope);
        // }
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.domain.gtMaster = angular.copy(this.domain.currentSelectedRecord);
        } else if (this.domain.newRecord == true && (!this.domain.gtMaster || !this.domain.gtMaster.isInitilized)) {
            this.domain.gtMaster = {};
        } else if (this.domain.currentSelectedRecord && (this.domain.recordEdited == true || this.domain.newRecord == true)) {
            //Do nothing
        }

        this.domain.gtMaster.storageTypeList = this.getStorageTypeList();
        this.assignDescriptionListToGtMaster();
        this.initAttachmentBars();
        let self = this;
        this.getGtType().then(() => {
            self.initUISortingOptions();
            self.loadGtMasterIdentificationData(self);
        });
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsGTDrawer = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        (e, ui) => {
                var logEntry = this.GTDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateGtType(self);
                // console.log('After: ' + logEntry);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                //super.checkValidationType(this.GTDrawerView, this.receiving, this.updateAmType, this);
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        (e, ui) => {
                self.updateGtType(self);
                // console.log('After: ' + logEntry);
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
        this.sortableOptionsPoDetailView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        (e, ui) => {
                self.updateGtType(self);
                // console.log('After: ' + logEntry);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.poDetailView.map(function (i) {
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
            "stop":        (e, ui) => {
                self.updateGtType(self);
                // console.log('After: ' + logEntry);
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
            "stop":        (e, ui) => {
                self.updateGtType(self);
                // console.log('After: ' + logEntry);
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

        this.sortableOptionsCommentsView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        (e, ui) => {
                self.updateGtType(self);
                // console.log('After: ' + logEntry);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.commentsView.map(function (i) {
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

        this.sortableOptionsRevisionHistoryView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        (e, ui) => {
                self.updateGtType(self);
                // console.log('After: ' + logEntry);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.revisionHistoryView.map(function (i) {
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

        if (!this.userData.isWebAdmin || !this.isFromGtMasterUIConfig || !this.gttypedomain || this.gttypedomain.screenIsViewOnly) {
            this.sortableOptionsGTDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsPoDetailView = {
                "disabled": true,
            };
            this.sortableOptionsContractView = {
                "disabled": true,
            };
            this.sortableOptionsInventoryView = {
                "disabled": true,
            };
            this.sortableOptionsCommentsView = {
                "disabled": true,
            };
            this.sortableOptionsRevisionHistoryView = {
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

    updateViews(self) {
        $log.info('updateViews');
        self.dataLoading = true;
        self.formatDate(self);
        self.loadCommentData();
        // self.populateCodes(self.lookUpUIElementById); //TODO
        self.domain.gtMasterOrig = angular.copy(self.domain.gtMaster);
        self.assignViewDataSources(self.criticalView, self.poDetailView, self.contractView, self.inventoryView, self.GTDrawerView, self.commentsView, self.revisionHistoryView);
        self.commentAttachSettings.attachmentGrp = self.domain.gtMaster.attachmentGrp;
        setTimeout(function () {
            self.dataLoading = false;
        }, 250);
    }

    // getGtMasterInfo(data) {
    //     let reqParams = {
    //         "chnumber": data && data.gtMaster ? data.gtMaster.chnumber : this.domain.gtMaster.chnumber,
    //         "loginId": this.userData.loginId,
    //         "businessUnit": this.userData.businessUnit,
    //         "toolNum": data && data.gtMaster ? data.gtMaster.toolNum : this.domain.gtMaster.toolNum,
    //         "siteCode": this.domain.gtMaster.siteCode,
    //         "supplierNumber": this.domain.gtMaster.chSupplier,
    //         "securityGroups": this.userData.securityGroups
    //     };

    //     return this.chIdentificationService.getGtMaster(reqParams)
    //         .then(gtMasterData => {
    //             $log.info("getGtMaster: ", gtMasterData);
    //             if (gtMasterData.message) {
    //                 this.warningMessage = gtMasterData.message;
    //                 angular.element('#warningMessGTMasterIdentification').modal('show');
    //             } else {
    //                 let self = this;
    //                 self.dataLoading = true;
    //                 if (this.domain.gtMaster.toolNum) {
    //                     this.domain.setGtMasterData(gtMasterData);
    //                     this.domain.gtMaster = gtMasterData.gtMaster;
    //                     this.updateWithGtMaster(this.domain.gtMaster);
    //                     this.formatDate();
    //                 } else {
    //                     this.domain.setGtMasterData(gtMasterData);
    //                     this.domain.gtMaster = gtMasterData.gtMaster;
    //                     this.addNewGtMaster(this.domain.gtMaster);
    //                     this.formatDate();
    //                 }
    //                 this.setAccess();
    //                 this.enableDisableFields();
    //                 this.disableChQtyFldIfSerialized();

    //                 if (this.isGtMasterUpdating) {
    //                     this.updateViews();
    //                     this.domain.isGtMasterUpdating = false;
    //                     this.isGtMasterUpdating = false;
    //                     this.newRecord = false;
    //                     this.paDateCheckedStatus = null;
    //                     this.isPaCommentsUpdating = false;
    //                     this.paUpdatedComments = null;
    //                 } else {
    //                     this.domain.setGtType({});
    //                     super.navigateToPage('chproductcomplaint');
    //                 }
    //                 if (this.userData.restrictSupplier) {
    //                     this.getDefaultContacts();
    //                 }
    //                 this.userAcceptedAllWarnings = false;
    //                 //Updating datasource may fire on change event
    //                 setTimeout(function () {
    //                     self.dataLoading = false;
    //                 }, 250);
    //             }
    //         });
    // }

    cancelData() {
        this.domain.gtMaster = angular.copy(this.domain.gtMasterOrig);
        this.domain.isGtMasterUpdating = false;
        this.domain.newRecord = false;
        this.updateViews(this);
        // this.$state.go('app.nonconformance.chlist');
        super.navigateToPage('chlist');
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection = [ this.criticalView, this.poDetailView, this.contractView, this.inventoryView, this.GTDrawerView, this.commentsView, this.revisionHistoryView ];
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
                (!element.isCustomElement && element.elementType !== 'number' && (this.domain.gtMaster[element.id] == null || this.domain.gtMaster[element.id] == '')) ||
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

        self.poDetailView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.inventoryView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.contractView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.commentsView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.revisionHistoryView.forEach(function (element) {
            self.isElementValid(element);
        });

        if (this.domain.gtMaster.location && this.domain.gtMaster.useAssetStockLocRel && this.validData) {
            let isValidStockRoom = false;
            this.domain.gtMaster.gtLocations.forEach(row => {
                if (row.location === this.domain.gtMaster.location ) {
                    isValidStockRoom = true;
                }
            });
            if (!isValidStockRoom) {
                let warningMsg = this.vari[0].LOCATION_RELATION_INVALID;
                this.warningMessage = warningMsg.replace('(%1)', this.domain.gtMaster.toolNum);
            }
            this.validData = isValidStockRoom;
        }

        if (!this.validData) {
            angular.element('#warningMessGTMasterIdentification').modal('show');
            return false;
        }

        if (!this.domain.gtMaster.toolNum) {
            this.lookUpUIElementById.toolNum.drawRedBorder = true;
            this.lookUpUIElementById.toolNum.drawRedBorder = true;
            this.warningMessage = this.vari[0].TOOL_NUM_REQUIRED;
            this.focusId = 'toolNum';
            angular.element('#warningMessGTMasterIdentification').modal('show');
            return false;
        } else {
            this.lookUpUIElementById.toolNum.drawRedBorder = false;
        }

        return true;
    }

    loadCommentData() {
        if ( this.domain.gtMaster && this.domain.gtMaster.gtMasterMtsn > 0 && this.domain.gtMaster.gtMasterMtsn != this.domain.gtMaster.gtMasterMtsnLoaded ) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      this.domain.gtMaster.rstatus,
                "mtsn":         this.domain.gtMaster.gtMasterMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        this.domain.gtMaster.commentText = data.data.text;
                        this.domain.gtMaster.gtMasterMtsnLoaded = angular.copy(memoRequestDto.mtsn);
                    });
            } else {
                this.domain.gtMaster.commentText = "";
            }
        }
        if ( this.domain.gtMaster && this.domain.gtMaster.catalogMtsn > 0 && this.domain.gtMaster.catalogMtsn != this.domain.gtMaster.catalogMtsnLoaded ) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      this.domain.gtMaster.rstatus,
                "mtsn":         this.domain.gtMaster.catalogMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        this.domain.gtMaster.catalogText = data.data.text;
                        this.domain.gtMaster.catalogMtsnLoaded = angular.copy(memoRequestDto.mtsn);
                    });
            } else {
                this.domain.gtMaster.catalogText = "";
            }
        }
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(self) {
        self.defaultUiFields();
        let loadCustomElementPromise = self.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let gtType = self.$state.current.name.includes('gttypeuiconfig') ? self.gttypedomain.gtType : self.gtType;
            let params = {
                "loginId":      self.userData.loginId,
                "screenName":   this.currentScreenName,
                //"typeCode": self.gtType.gtType,
                "typeCode":     gtType.gtype,
                "typeRev":      1,    //GT Master record is not tied to GT type hence use static value for saving UI layout
                "businessUnit": gtType.businessUnit
            };
            super.loadUILayout(params, true).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.poDetailView, uiLayoutObj.contractView, uiLayoutObj.inventoryView, uiLayoutObj.adminDrawerView, uiLayoutObj.commentsView, uiLayoutObj.revisionHistoryView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ self.criticalView, self.poDetailView, self.contractView, self.inventoryView, self.GTDrawerView, self.commentsView, self.revisionHistoryView ]);
                        if (uiLayoutObj.criticalView) {
                            self.criticalView = self.mergeUiLayout(uiLayoutObj.criticalView, self.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.poDetailView) {
                            self.poDetailView = self.mergeUiLayout(uiLayoutObj.poDetailView, self.poDetailView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.contractView) {
                            self.contractView = self.mergeUiLayout(uiLayoutObj.contractView, self.contractView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.inventoryView) {
                            self.inventoryView = self.mergeUiLayout(uiLayoutObj.inventoryView, self.inventoryView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            self.GTDrawerView = self.mergeUiLayout(uiLayoutObj.adminDrawerView, self.GTDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.commentsView) {
                            self.commentsView = self.mergeUiLayout(uiLayoutObj.commentsView, self.commentsView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.revisionHistoryView) {
                            self.revisionHistoryView = self.mergeUiLayout(uiLayoutObj.revisionHistoryView, self.revisionHistoryView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + self.gtType.gtype);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                self.assignViewDataSources(self.criticalView, self.poDetailView, self.contractView, self.inventoryView, self.GTDrawerView, self.commentsView, self.revisionHistoryView);
                let combinedArrayOfAllSection = [ self.criticalView, self.poDetailView, self.contractView, self.inventoryView, self.GTDrawerView, self.commentsView, self.revisionHistoryView ];
                self.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                self.setAccess();
                if (this.domain.gtMaster && this.domain.gtMaster.toolNum && !self.domain.newRecord) {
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
                self.enableDisableFields();
                // if (self.domain.gtMaster && self.domain.gtMaster.toolNum) {
                //     if (!self.getIsStatusViewOnly()) {
                //         super.lockGtMaster(this.domain.gtMaster.toolNum);
                //     }
                // }
                $('#commentText').attr('contenteditable', !this.lookUpUIElementById["commentText"].isReadOnly);
                $('#catalogText').attr('contenteditable', !this.lookUpUIElementById["catalogText"].isReadOnly);
                if (self.isFromGtMasterUIConfig) {
                    self.uiConfigSetup(); //Only for GtType maintenance
                    if (!this.isWebAdminAndFromUiConfig() || !this.gttypedomain || this.gttypedomain.screenIsViewOnly) {
                        this.disableValidationIcons(this.criticalView);
                        this.disableValidationIcons(this.poDetailView);
                        this.disableValidationIcons(this.contractView);
                        this.disableValidationIcons(this.inventoryView);
                        this.disableValidationIcons(this.GTDrawerView);
                        this.disableValidationIcons(this.commentsView);
                        this.disableValidationIcons(this.revisionHistoryView);
                    }
                }
                this.loadCustomElementsData();
                self.updateViews(self);
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.poDetailView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.contractView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.inventoryView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.commentsView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.revisionHistoryView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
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
    setElementState(element, readOnlyValue, validateValue, forceRequired, editWoRevValue) {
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
                this.poDetailView = this.poDetailView.filter(function (el) {
                    return el.id != element;
                });
                this.contractView = this.contractView.filter(function (el) {
                    return el.id != element;
                });
                this.inventoryView = this.inventoryView.filter(function (el) {
                    return el.id != element;
                });
                this.GTDrawerView.push(elmentToMove);
                this.commentsView = this.commentsView.filter(function (el) {
                    return el.id != element;
                });
                this.revisionHistoryView = this.revisionHistoryView.filter(function (el) {
                    return el.id != element;
                });
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        let gtType = {};
        let gtPwadmin =  this.userData.gtData.gtPwadmin || {};
        let isContractFieldsReadonly = gtPwadmin.editContractFields == 'T' ? 'F' : 'T';
        let isInventoryFieldsReadonly = gtPwadmin.editInventoryFields == 'T' ? 'F' : 'T';
        if (this.gttypedomain && this.$state.current.name.includes('gttypeuiconfig')) {
            gtType = this.gttypedomain.gtType;
        } else {
            gtType = this.gtType;
        }
        if (this.domain.newRecord) {
            let isToolReadyOnly = (gtType && gtType.autoSequenceToolnumbers == "T" && gtType.forceAutoSequenceUse == "T") ? "T" : "F";
            this.setElementState("toolNum", isToolReadyOnly, "O", "T");
        } else {
            this.setElementState("toolNum", "T", "O", "T");
        }
        this.setElementState("stockRoom", "F", gtType.locValidate, "F");
        this.setElementState("location", "F", gtType.locValidate, "F");
        // this.setElementState("locationCode", "F", gtType.issuedToValidate, "F");
        this.setElementState("category", "F", gtType.categoryValidate, "F");
        this.setElementState("fedSupplyCode", "F", gtType.fedSupplyCodeValidate, "F");
        this.setElementState("fedSupplyClass", "F", gtType.fedSupplyClassValidate, "F");
        this.setElementState("manufacturer", "F", gtType.manufacturerValidate, "F");
        this.setElementState("toolClass", "F", gtType.toolClassValidate, "F");
        this.setElementState("poNumber", "F", gtType.poValidate, "F");
        this.setElementState("lineNumber", "F", gtType.poValidate, "F");
        this.setElementState("partNumber", "F", gtType.pnValidate, "F");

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
            self.gttypedomain.gtType.locValidate = self.lookUpUIElementById.location.validationType;
            self.gttypedomain.gtType.categoryValidate = self.lookUpUIElementById.category.validationType;
            self.gttypedomain.gtType.pnValidate = self.lookUpUIElementById.partNumber.validationType;
            self.gttypedomain.gtType.fedSupplyCodeValidate = self.lookUpUIElementById.fedSupplyCode.validationType;
            self.gttypedomain.gtType.fedSupplyClassValidate = self.lookUpUIElementById.fedSupplyClass.validationType;
            self.gttypedomain.gtType.manufacturerValidate = self.lookUpUIElementById.manufacturer.validationType;
            self.gttypedomain.gtType.toolClassValidate = self.lookUpUIElementById.toolClass.validationType;
            self.gttypedomain.gtType.poValidate = self.lookUpUIElementById.poNumber.validationType;

            self.gttypedomain.setRecordEdited();
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.poDetailView, this.contractView, this.inventoryView, this.GTDrawerView, this.commentsView, this.revisionHistoryView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the gtType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.poDetailView, this.contractView, this.inventoryView, this.GTDrawerView, this.commentsView, this.revisionHistoryView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateGtType);
    }

    assignViewDataSources(criticalView, poDetailView, contractView, inventoryView, GTDrawerView, commentsView, revisionHistoryView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(contractView);
        this.assignUILayoutDataSources(poDetailView);
        this.assignUILayoutDataSources(inventoryView);
        this.assignUILayoutDataSources(GTDrawerView);
        this.assignUILayoutDataSources(commentsView);
        this.assignUILayoutDataSources(revisionHistoryView);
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
                "id":                      "gtype",
                "elementType":             "input",
                "displayLabelID":          "ASSET_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "isRequired":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "gtype",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "4",
                "helpdoc_key":             "GT_TYPE"
            },
            {
                "id":                      "stockRoom",
                "elementType":             "input",
                "displayLabelID":          "STOCK_ROOM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "isRequired":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "stockRoom",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "2",
                "helpdoc_key":             "STOCK_ROOM_LOCATION"
            },
            {
                "id":                      "custodian",
                "elementType":             "input",
                "displayLabelID":          "CUSTODIAN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "custodian",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "30",
                "helpdoc_key":             "CUSTODIAN"
            },
            {
                "id":                      "toolNum",
                "elementType":             "input",
                "displayLabelID":          "ASSET_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "isRequired":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "toolNum",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "32",
                "helpdoc_key":             "ASSET_NUMBER"
            },
            {
                "id":                      "toolNumDesc",
                "elementType":             "inputWithOption",
                "displayLabelID":          "DESCRIPTION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "toolNumDesc",
                "ngChangeEventName":       "dataModified",
                "optionValues":            "gtDescriptionList",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "40",
                "helpdoc_key":             "DESCRIPTION"
            },
            {
                "id":                      "gaugeIdentity",
                "elementType":             "input",
                "displayLabelID":          "TOOL_IDENTITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "gaugeIdentity",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "TOOL_IDENTITY"
            },
            {
                "id":                      "cmsNumber",
                "elementType":             "input",
                "displayLabelID":          "CMS_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "cmsNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "3",
                "helpdoc_key":             "CMS_NUMBER"
            },
            {
                "id":                      "testStationNum",
                "elementType":             "input",
                "displayLabelID":          "TEST_STATION_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "testStationNum",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "32",
                "helpdoc_key":             "TEST_STATION_NUMBER"
            },
            {
                "id":                      "natoStockroomNumber",
                "elementType":             "input",
                "displayLabelID":          "NATO_STOCK_NUMBER",
                "isVisible":               this.gtType.maintScreen == 5,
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
                "maxlength":               "20",
                "helpdoc_key":             "NATO_STOCK_NUMBER"
            },
            {
                "id":                      "nationalStockroomNumber",
                "elementType":             "input",
                "displayLabelID":          "NATIONAL_STOCK_NUMBER",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "nationalStockroomNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "N_STOCK_NUMBER"
            },
            {
                "id":                      "otherStockroomNumber",
                "elementType":             "input",
                "displayLabelID":          "OTHER_STOCK_NUMBER",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "otherStockroomNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20"
            },
            {
                "id":                      "location",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "STOCK_ROOM_LOCATION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       "gtLocations",
                "bindValue":               "location",
                "codePropertyName":        "location",
                "descriptionPropertyName": "locationDesc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "STOCK_ROOM_LOCATION"
            },
            {
                "id":                      "locationCmnts",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "LOCATION_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "locationCmnts",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "40",
                "helpdoc_key":             "LOCATION_COMMENTS"
            },
            {
                "id":                      "category",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CATEGORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       "gtCategoryList",
                "bindValue":               "category",
                "codePropertyName":        "category",
                "descriptionPropertyName": "categoryDesc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CATEGORY_CODE"
            },
            {
                "id":                      "partNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "partNumber",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openPartNumberFindForm",
                "ngBlurEventName":         "lookupPartNumber",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEventName": "partNumberDrillDownOpen",
                "maxlength":               "50",
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                      "partRevision",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "partRevision",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "modelNum",
                "elementType":             "input",
                "displayLabelID":          "MODEL_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "modelNum",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "50",
                "helpdoc_key":             "MODEL_NUMBER"
            },
            {
                "id":                      "rangeNum",
                "elementType":             "input",
                "displayLabelID":          "RANGE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "rangeNum",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "50"
            },
            {
                "id":                      "subdivided",
                "elementType":             "input",
                "displayLabelID":          "SUBDIVIDED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "subdivided",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "SUBDIVIDED"
            },
            {
                "id":                      "accuracy",
                "elementType":             "input",
                "displayLabelID":          "ACCURACY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "accuracy",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "50",
                "helpdoc_key":             "ACCURACY"
            },
            {
                "id":                      "wearTolerrance",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "WEAR_TOLERANCE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "wearTolerrance",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "WEAR_TOLERANCE"
            },
            {
                "id":                      "fixedAssetNumber",
                "elementType":             "input",
                "displayLabelID":          "FIXED_ASSET_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "fixedAssetNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "FIXED_ASSET_NUMBER"
            },
            {
                "id":                      "firmwareRevision",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "FIRMWARE_REVISION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "firmwareRevision",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "FIRMWARE_REVISION"
            },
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
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ASSET_STATUS"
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
                "ngClickEventName":        "openLocationCodeFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "60",
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "dateService",
                "elementType":             "date",
                "displayLabelID":          "PLACED_IN_SERVICE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "dateService",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLACED_IN_SERVICE"
            },
            {
                "id":                      "technician",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "GT_TECHNICIAN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "technician",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openLoginIdFindForm",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownTechnician",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "8",
                "helpdoc_key":             "GT_TECHNICIAN"
            },
            {
                "id":                      "skillLevel",
                "elementType":             "searchableinput",
                "displayLabelID":          "SKILL_LEVEL",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "skillLevel",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openSkillFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "10",
                "helpdoc_key":             "SKILL_LEVEL"
            },
            {
                "id":                      "toolNumCost",
                "elementType":             "input",
                "displayLabelID":          "ASSET_NUMBER_COST",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "toolNumCost",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "15",
                "helpdoc_key":             "TOOL_NUMBER_COST"
            },
            {
                "id":                      "fedSupplyCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "FEDERAL_SUPPLY_CODE",
                "isVisible":               this.gtType.maintScreen == 5,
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
                "isVisible":               this.gtType.maintScreen == 5,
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
            },
            {
                "id":                      "manufacturer",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "manufacturer",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openManufacturerFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               "25",
                "helpdoc_key":             "MANUFACTURER"
            },
            {
                "id":                      "manufacturerSn",
                "elementType":             "input",
                "displayLabelID":          "MANUFACTURER_SERIAL_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "manufacturerSn",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "MANUFACTURER_SERIAL_NUM"
            },
            {
                "id":                      "environmentNum",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ENVIRONMENT_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "environmentNum",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "7",
                "helpdoc_key":             "ENVIRONMENT_NUMBER"
            },
            {
                "id":                      "associatedTo",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "USED_ON",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "associatedTo",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "USED_ON"
            },
            {
                "id":                      "lastActivityDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_LAST_ACTIVE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "lastActivityDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_LAST_ACTIVITY"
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
                "ngChangeEventName":       "dataModified",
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
                "isReadOnly":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "cost",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COST"
            },
            {
                "id":                      "delinqNoticeDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_DELINQUENCY_NOTICE_SENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "delinqNoticeDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DELINQUENCY_NOTICE_SENT"
            },
            {
                "id":                      "delinqNoticeSent",
                "elementType":             "checkbox",
                "displayLabelID":          "DELINQUENCY_NOTICE_SENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "delinqNoticeSent",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DELINQUENT_NOTICE_SENT_CB"
            },
            {
                "id":                      "extendedCost",
                "elementType":             "number",
                "displayLabelID":          "EXTENDED_COST",
                "isVisible":               this.gtType.maintScreen == 5,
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
                "id":                      "unitOfMeasure",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "UNIT_OF_MEASURE",
                "isVisible":               this.gtType.maintScreen == 5,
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
                "maxlength":               "4",
                "helpdoc_key":             "UNIT_OF_MEASURE"
            },
            {
                "id":                      "weight",
                "elementType":             "input",
                "displayLabelID":          "WEIGHT",
                "isVisible":               this.gtType.maintScreen == 5,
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
                "maxlength":               "10",
                "helpdoc_key":             "WEIGHT"
            },
            {
                "id":                      "toolClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "ASSET_CLASSIFICATION",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       "assetClassificationList",
                "bindValue":               "toolClass",
                "codePropertyName":        "toolClass",
                "descriptionPropertyName": "toolClassDesc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "ASSET_CLASSIFICATION"
            },
            {
                "id":                      "loantype",
                "elementType":             "input",
                "displayLabelID":          "UK_MD_LOAN_TYPE",
                "isVisible":               this.gtType.maintScreen == 5,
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
                "maxlength":               "30",
                "helpdoc_key":             "UK_MD_LOAN_TYPE"
            },
            {
                "id":                      "industrialSecClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "INDUSTRIAL_SECURITY_CLASSIFICATION",
                "isVisible":               this.gtType.maintScreen == 5,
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
                "id":                      "storageType",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "STORAGE_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "dropdownselection":       "storageTypeList",
                "bindValue":               "storageType",
                "codePropertyName":        "storageType",
                "descriptionPropertyName": "storageTypeDesc",
                "ngChangeEventName":       "dataModified",
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "STORAGE_TYPE"
            },
        ];

        this.poDetailView = [
            {
                "id":                      "poNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "poNumber",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openPoNumberFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               "20",
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "lineNumber",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "lineNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "10",
                "helpdoc_key":             "PO_LINE_NUMBER"
            },
            {
                "id":                      "purchaseDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_PO",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "purchaseDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_PO"
            }
        ];

        this.contractView = [
            {
                "id":                      "owningContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "OWNING_CONTRACT",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "owningContract",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openContractFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "130",
                "helpdoc_key":             "OWNING_CONTRACT"
            },
            {
                "id":                      "owningDepartment",
                "elementType":             "searchableinput",
                "displayLabelID":          "OWNING_DEPARTMENT",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "owningDepartment",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openDepartmentFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "OWNING_DEPARTMENT"
            },
            {
                "id":                      "contractAuthDoc",
                "elementType":             "input",
                "displayLabelID":          "AUTHORIZING_DOCUMENT_NUMBER",
                "isVisible":               this.gtType.maintScreen == 5,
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
                "maxlength":               "20",
                "helpdoc_key":             "AUTHORIZING_DOCUMENT_NUMBER"
            },
            {
                "id":                      "owningOrganization",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "owningOrganization",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openCustomerFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "customerDrillDownOpen",
                "maxlength":               "30",
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                      "contractPostDate",
                "elementType":             "date",
                "displayLabelID":          "CONTRACT_POST_DATE",
                "isVisible":               this.gtType.maintScreen == 5,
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
                "isVisible":               this.gtType.maintScreen == 5,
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
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "invDate",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "dateOfInventoryFieldClicked",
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
                "isVisible":               this.gtType.maintScreen == 5,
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
                "isVisible":               this.gtType.maintScreen == 5,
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
                "maxlength":               "20",
                "helpdoc_key":             "INVENTORY_AUTHORIZING_DOCUMENT"
            },
            {
                "id":                      "invRefDocDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_AUTHORIZING_DOCUMENT",
                "isVisible":               this.gtType.maintScreen == 5,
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
                "isVisible":               this.gtType.maintScreen == 5,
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
                "helpdoc_key":             "ACCOUNTED_FOR_DURING_LAST_INVENTORY"
            }
        ];

        this.commentsView = [
            {
                "id":                      "commentText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   "col-xs-6 col-sm-6 col-md-6",
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "commentText",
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
            {
                "id":                      "catalogText",
                "elementType":             "textarea",
                "displayLabelID":          "CATALOG",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   "col-xs-6 col-sm-6 col-md-6",
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "catalogText",
                "ngChangeEventName":       "updateCatalogText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CATALOG"
            }
        ];

        this.revisionHistoryView = [
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "whoModified",
                "ngChangeEventName":       "dataModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "whoRevisedDrillDownOpen",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "dateModified",
                "elementType":             "input",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "dateModified",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "toolNumRev",
                "elementType":             "input",
                "displayLabelID":          "REVISION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "toolNumRev",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISION"
            }
        ];
        if (this.isFromGtMasterUIConfig && this.gttypedomain) {
            [ ...this.criticalView,
                ...this.poDetailView,
                ...this.contractView,
                ...this.inventoryView,
                ...this.commentsView,
                ...this.revisionHistoryView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "gttypedomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadGtMasterIdentificationData(self) {
        this.bindDataToScreen(self);
    }

    /** bindDataToScreen binds the CH information to the UI: Fields, grids and the CH Objective attachment bar. */
    bindDataToScreen(self) {
        // getDefaultContacts
        if (self.userData.restrictSupplier) {
            self.domain.gtMaster.businessUnit = self.userData.businessUnit;
            self.getDefaultContacts();
        }
        if (self.domain.newRecord && self.creationInitiated) {
            self.domain.gtMaster = {};
            self.domain.gtMaster.siteCodeList = [];
            self.domain.gtMaster.businessUnit = self.userData.businessUnit;
            if (self.domain.gtMaster && self.gtType.autoSequenceToolnumbers == "T" && self.gtType.forceAutoSequenceUse == "T") {
                self.isToolNumDisabled = true;
                if (self.gtType.toolNumPrefix) {
                    self.domain.gtMaster.toolNum = self.gtType.toolNumPrefix + '-';
                }
                self.domain.gtMaster.toolNum = self.domain.gtMaster.toolNum + 'NEW';
            } else if (self.gtType && self.gtType.autoSequenceToolnumbers == "T" && self.gtType.forceAutoSequenceUse == "F") {
                self.isToolNumDisabled = false;
                if (self.gtType.toolNumPrefix) {
                    self.domain.gtMaster.toolNum = self.gtType.toolNumPrefix + '-';
                }
                self.domain.gtMaster.toolNum = self.domain.gtMaster.toolNum + 'NEW';
            }
            self.domain.gtMaster.gtype = self.userData.gtData.gtype;
            self.domain.gtMaster.stockRoom = self.userData.gtData.stockRoom;
            self.domain.gtMaster.toolNumCost = 0;
            self.domain.gtMaster.calIntOrExt = 'I';
            self.domain.gtMaster.calUses = 0;
            self.domain.gtMaster.totalNumUses = 0;
            self.domain.gtMaster.useAsFreqAdj = 'F';
            self.domain.gtMaster.gtStatusCode = 'NEW';
            self.domain.gtMaster.useAsTstStation = 'F';
            self.domain.gtMaster.isInitilized = true;
            self.domain.gtMaster.storageTypeList = self.getStorageTypeList();
            self.domain.gtMaster.storageType = 'N/A';
            //TODO - initialize if needed
            // self.setHeaderInfo( self.domain.gtMaster, self.parentScope );
        }
        self.populateCodes();
        self.formatDate(self);
        self.loadUILayout(self);
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(self) {
        self.domain.gtMaster.lastActivityDate = self.frmtDateToDate(self.domain.gtMaster.lastActivityDate);
        self.domain.gtMaster.lastCalDate = self.frmtDateToDate(self.domain.gtMaster.lastCalDate);
        self.domain.gtMaster.calDueDate = self.frmtDateToDate(self.domain.gtMaster.calDueDate);
        self.domain.gtMaster.statusCodeDate = self.frmtDateToDate(self.domain.gtMaster.statusCodeDate);
        self.domain.gtMaster.delinqNoticeDate = self.frmtDateToDate(self.domain.gtMaster.delinqNoticeDate);
        self.domain.gtMaster.purchaseDate = self.frmtDateToDate(self.domain.gtMaster.purchaseDate);
        self.domain.gtMaster.freqChangeDate = self.frmtDateToDate(self.domain.gtMaster.freqChangeDate);
        self.domain.gtMaster.escCalibDate = self.frmtDateToDate(self.domain.gtMaster.escCalibDate);
        self.domain.gtMaster.escTransDate = self.frmtDateToDate(self.domain.gtMaster.escTransDate);
        self.domain.gtMaster.contractAuthDate = self.frmtDateToDate(self.domain.gtMaster.contractAuthDate);
        self.domain.gtMaster.contractPostDate = self.frmtDateToDate(self.domain.gtMaster.contractPostDate);
        self.domain.gtMaster.invDate = self.frmtDateToDate(self.domain.gtMaster.invDate);
        self.domain.gtMaster.invRefDocDate = self.frmtDateToDate(self.domain.gtMaster.invRefDocDate);
        self.domain.gtMaster.invPostDate = self.frmtDateToDate(self.domain.gtMaster.invPostDate);
        self.domain.gtMaster.dateService = self.frmtDateToDate(self.domain.gtMaster.dateService);
        self.domain.gtMaster.recalcCalStatusDate = self.frmtDateToDate(self.domain.gtMaster.recalcCalStatusDate);
        self.domain.gtMaster.dateConfirmed = self.frmtDateToDate(self.domain.gtMaster.dateConfirmed);
    }

    populateCodes() {
        if (!this.domain.gtMaster) {
            return;
        }
        let self = this;
        if (!this.isFromGtMasterUIConfig) {
            this.getStockRoomLocationsList();
        }
        if (!this.domain.gtCategoryList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.listAssetCategory( params )
                .then( data => {
                    data = data.data;
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessGTMasterIdentification').modal('show');
                    } else {
                        this.domain.gtCategoryList = data.gtCategoryList;
                        this.domain.gtMaster.gtCategoryList = data.gtCategoryList;
                        this.domain.gtMaster.gtCategoryList.sort((a, b) => (a.category > b.category) ? 1 : -1);
                    }
                } );
        } else {
            this.domain.gtMaster.gtCategoryList = this.domain.gtCategoryList;
            this.domain.gtMaster.gtCategoryList.sort((a, b) => (a.category > b.category) ? 1 : -1);
        }

        this.getAssetClassificationList();
        this.getSecurityClassificationList();
        this.getFedSupplyCodeList();
        this.getFedSupplyClassificationList();
        this.getAssetStatusList();
        this.assignDescriptionListToGtMaster();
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
        let typeRev = this.gtType.typeRev;
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let poDetailView = this.getViewWithoutDataSources(this.poDetailView);
        let contractView = this.getViewWithoutDataSources(this.contractView);
        let inventoryView = this.getViewWithoutDataSources(this.inventoryView);
        let GTDrawerView = this.getViewWithoutDataSources(this.GTDrawerView);

        let uiLayout = { "criticalView": criticalView, "poDetailView": poDetailView, "contractView": contractView, "inventoryView": inventoryView, "adminDrawerView": GTDrawerView };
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

    updateCommentText () {
        this.domain.gtMaster.isCommentUpdated = true;
        this.dataModified();
    }

    updateCatalogText () {
        this.domain.gtMaster.isCatalogUpdated = true;
        this.dataModified();
    }

    saveCommentAttachments( attachmentGrp ) {
        this.domain.gtMaster.attachmentGrp = attachmentGrp;
        this.domain.gtMaster.isAttachmentUpdated = true;
        this.dataModified();
    }

    openPartNumberFindForm() {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        angular.element( '#productTabId' ).trigger( 'click' );
        this.partInfoFromItemMaster(selectedRow[0]);
        this.dataModified();
    }
    openLoginIdFindForm() {
        this.findFormLoaded.loginIdFindForm = true;
        this.timeout(() => {
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }, 0);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.domain.gtMaster.technician = rows[0].loginId;
        this.dataModified();
    }

    openManufacturerFindForm() {
        this.findFormLoaded.manufacturerFindForm = true;
        this.timeout(() => {
            angular.element('#manufacturerQuery').modal('show');
            openManufacturerFindForm(this);
        }, 0);
    }

    manufacturerFindFormGridClickOK(selectedRow) {
        angular.element('#manufacturerQuery').modal('hide');
        this.domain.gtMaster.manufacturer = selectedRow[0].manufacturer;
        this.dataModified();
    }

    openPoNumberFindForm() {
        this.findFormLoaded.poNumberFindForm = true;
        this.timeout(() => {
            angular.element('#poNumberQuery').modal('show');
            openPoNumberFindForm(this);
        }, 0);
    }

    poNumberFindFormGridClickOK(selectedRows) {
        angular.element('#poNumberQuery').modal('hide');
        if (selectedRows && selectedRows.length) {
            this.domain.gtMaster.poNumber = selectedRows[0].poNumber;
            this.domain.gtMaster.lineNumber = selectedRows[0].poLine;
            this.dataModified();
        }
    }

    openContractFindForm() {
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

    openCustomerFindForm() {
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
            this.dataModified();
        }
        angular.element('#departmentQuery').modal('hide');
    }

    openLocationCodeFindForm() {
        this.findFormLoaded.locationFindForm = true;
        this.timeout(() => {
            angular.element( '#locationQuery' ).modal( 'show' );
            let lookupParams = {
                "moduleType": "GT"
            };
            openLocationFindForm(this, lookupParams, false);
        }, 0);
    }

    locationFindFormGridClickOK ( row ) {
        angular.element( '#locationQuery' ).modal( 'hide' );
        if (row && row[0].locateCode) {
            this.dataModified();
            this.domain.gtMaster.locationCode = row[0].locateCode;
        }
    }

    openSkillFindForm() {
        this.findFormLoaded.skillLevelFindForm = true;
        this.timeout(() => {
            angular.element( '#skillLevelQuery' ).modal( 'show' );
            openSkillLevelFindForm(this, "GT");
        }, 0);
    }

    skillLevelFindFormGridClickOK(row) {
        angular.element( '#skillLevelQuery' ).modal( 'hide' );
        this.domain.gtMaster.skillLevel = row.skillLevel;
        this.dataModified();
    }

    getStorageTypeList() {
        var storageTypeList = [
            {
                'storageType':     'N/A',
                'storageTypeDesc': 'N/A'
            },
            {
                'storageType':     'COOLER',
                'storageTypeDesc': 'Cooler'
            },
            {
                'storageType':     'FREEZER',
                'storageTypeDesc': 'Freezer'
            }
        ];
        return storageTypeList;
    }

    partNumberDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.gtMaster.partNumber, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    whoRevisedDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.gtMaster.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownTechnician() {
        this.showInfoDrilldownFrom(this.domain.gtMaster.technician, this.vari[0].GT_TECHNICIAN, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    customerDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.gtMaster.owningOrganization, this.vari[0].CUSTOMER, this.enums.INFO_DRILLDOWN_TYPE.CUSTOMER);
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

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (this.domain.gtMaster) {
            switch (eventType) {
                case "stateChange":
                    if (event) {
                        if ((this.domain.recordEdited && this.domain.gtMaster.toolNum) || (this.gttypedomain && !this.gttypedomain.saveDataDisable)) {
                            if ((this.getGoingToState() != "app.gtmaster.gtmasterpropertyrecord") &&
                                    (this.getGoingToState() != "app.gtmaster.gtmastercalibration") &&
                                    (this.getGoingToState() != "app.gtmaster.gtmasteridentification")) {
                                this.goingToStateWithoutSaving = super.getGoingToState();
                                event.preventDefault();
                                doLogout = false;
                                this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                                angular.element('#warningMessGTMasterIdentification').modal('show');
                                break;
                            }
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

    dateOfInventoryFieldClicked() {
        if ((this.domain.gtMaster.invDate == null || this.domain.gtMaster.invDate == undefined) && this.userData.gtData.gtPwadmin.editInventoryFields == 'T') {
            this.domain.gtMaster.invDate = moment().milliseconds(0).seconds(0).toDate();
            this.dataModified();
        }
    }

    fetchLabels() {
        let selectedRows = [];
        if (this.domain.currentSelectedRecord) {
            selectedRows.push(this.domain.currentSelectedRecord);
        }

        if (this.userData.businessUnitObj.printCsvLblFile == "P") {
            if (selectedRows.length > 0) {
                if (!this.gtLabelVersion && window.localStorage.getItem('gtLabelVersion')) {
                    this.gtLabelVersion = window.localStorage.getItem('gtLabelVersion');
                } else if (!this.gtLabelVersion) {
                    this.gtLabelVersion = "v7";
                }
                angular.element('#gtLabelVersionSelectModal').modal('show');
            }
        } else {
            let form = this.constructDownloadCvsForm(selectedRows);
            form.submit();
            document.body.removeChild( form );
        }
    }

    constructDownloadCvsForm (rows) {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'gt/downloadTransactionOutCSV';
        var form = document.createElement( "form" );
        form.target = '_blank';
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadCvsForm( form, rows );

        document.body.appendChild( form );
        this.scope.$emit("SET_WARNING_MESS", this.vari[0].CSV_CREATED);
        angular.element('#warningMess').modal('show');

        return form;
    }

    addFieldsToDownloadCvsForm ( form, rows ) {
        let data = JSON.stringify( this.prepParamsForReportCvs(rows) );
        let hiddenField = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", data );
        form.appendChild( hiddenField );
    }

    prepParamsForReportCvs (rows) {
        return {
            "toolNum":   rows[0].toolNum,
            "labelType": this.gtLabelVersion,
            "cvsList":   rows.map( entry => {
                let params = {
                    "toolNum":    entry.toolNum,
                    "calDueDate": this.dateToFrmtDate(entry.calDueDate)
                };
                if (this.gtLabelVersion == "v9" && this.userData.businessUnitObj.printCsvLblFile == "P") {
                    params.partNumber = entry.partNumber;
                } else {
                    params.locationCode = entry.locationCode;
                }
                return params;
            } )
        };
    }

    constructDownloadForm (rows) {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'gt/downloadTransactionOutPDF';
        var form = document.createElement( "form" );
        form.target = '_blank';
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form, rows );

        document.body.appendChild( form );

        return form;
    }

    addFieldsToDownloadForm ( form, rows ) {
        let params = JSON.stringify( this.prepParamsForReportCvs(rows) );

        let hiddenField = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", params );
        form.appendChild( hiddenField );
    }

    gtLabelVersionSelected() {
        let selectedRows = [];
        if (this.domain.currentSelectedRecord) {
            selectedRows.push(this.domain.currentSelectedRecord);
        }
        let form = this.constructDownloadForm(selectedRows);
        form.submit();
        document.body.removeChild( form );
        if (this.gtLabelVersion != window.localStorage.getItem('gtLabelVersion')) {
            window.localStorage.setItem('gtLabelVersion', this.gtLabelVersion);
        }
    }
    lookupPartNumber () {
        if (this.domain.gtMaster && this.domain.gtMaster.partNumber) {
            let params = {
                "partNumber":   this.domain.gtMaster.partNumber,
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
    partInfoFromItemMaster(partNumberInfo) {
        this.domain.gtMaster.partNumber = partNumberInfo.partNumber;
        this.domain.gtMaster.partRevision = partNumberInfo.partRevision;
    }

    showWarningMessage(message) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default GTMasterIdentificationController;
