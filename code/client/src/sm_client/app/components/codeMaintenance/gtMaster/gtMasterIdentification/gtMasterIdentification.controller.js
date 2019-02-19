// LINT_TAG 590B4BE1753F725788333BA40F1871D2903232630D1BBAA346858E7945C90706
'use strict';
import GTMasterController from '../gtMaster.controller'

class GTMasterIdentificationController extends GTMasterController {
    constructor(gtMasterIdentificationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, gtmasterservice) {
        super(gtMasterIdentificationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterIdentificationService = gtMasterIdentificationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;
         this.validationTypes = ['O','L','V', 'N', 'D'];
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.category && self.record.category != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_CATEGORY_CODE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#category').focus(); }, 500);
                }
                angular.element('#warningMessGTMasterIdentification').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = {};
            self.record.businessUnit = self.userData.businessUnit;
            if(self.record && self.userData.gtData.gtTypeObj.autoSequenceToolnumbers == "T" && self.userData.gtData.gtTypeObj.forceAutoSequenceUse == "T") {
                self.isToolNumDisabled = true;
                if(self.userData.gtData.gtTypeObj.toolNumPrefix) {
                    self.record.toolNum = self.userData.gtData.gtTypeObj.toolNumPrefix + '-';
                } 
                self.record.toolNum = self.record.toolNum + 'NEW';
            } else if(self.userData.gtData.gtTypeObj && self.userData.gtData.gtTypeObj.autoSequenceToolnumbers == "T" && self.userData.gtData.gtTypeObj.forceAutoSequenceUse == "F") {
                self.isToolNumDisabled = false;
            }
            self.record.gtype = self.userData.gtData.gtype;
            self.record.stockRoom = self.userData.gtData.stockRoom;
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessGTMasterIdentification').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

        this.activate();
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if(action) {
            action();
        }
    }
    
    activate() {
        super.activate();
        // if (this.domain.getGtType().gtType) {
        //     console.log("gtTypeObj: ", this.domain.getGtType());
        //     this.domain.isChCreating = true;
        //     this.isTraceByNone = true;
        //     this.isTraceBySerial = false;
        //     super.emptyHeaderInfo(this.parentScope);
        // }
        this.domain.gtMaster = {};
        this.initAttachmentBars();
        this.toolNum = this.domain.gtMaster.toolNum;
        this.gtType = this.domain.getGtType();
        this.initUISortingOptions();
        this.loadGtMasterIdentificationData();
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsCHDrawer = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone'
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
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
                    })
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsPoDetailView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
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
                    })
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsContractView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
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
                    })
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsInventoryView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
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
                    })
                    this.receiving = false;
                }
            }
        };

        this.sortableOptionsCommentsView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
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
                    })
                    this.receiving = false;
                }
            }
        };

        this.sortableOptionsRevisionHistoryView = {
            "connectWith": '#GTMasterIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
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
                    })
                    this.receiving = false;
                }
            }
        };

        if (this.userData.isWebAdmin == false) {
            this.sortableOptionsCHDrawer = {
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

    updateViews() {
        $log.info('updateViews');
        this.formatDate();
        this.populateCodes(this.lookUpUIElementById);
        this.gtMasterOrig = angular.copy(this.gtMaster);
        this.assignViewDataSources(this.criticalView, this.poDetailView, this.contractView, this.inventoryView, this.CHDrawerView, this.commentsView, this.revisionHistoryView);
    }

    // saveGtMasterDataToDb(cleanup) {
    //     if (this.domain.isChCreating || this.domain.isGtMasterUpdating || cleanup) {
    //         if (this.gtMaster.chPo) {
    //             this.gtMaster.chPo = (this.gtMaster.chPo).toUpperCase();
    //         }
    //         this.gtMaster.businessUnit = this.gtMaster.businessUnit ? this.gtMaster.businessUnit : this.userData.businessUnit;
    //         this.gtMaster.gtType = this.gtMaster.gtType ? this.gtMaster.gtType : this.domain.getGtType().gtType;
    //         this.gtMaster.gtTypeRev = this.gtMaster.gtTypeRev ? this.gtMaster.gtTypeRev : this.domain.getGtType().typeRev;

    //         let gtMasterParams = {};
    //         gtMasterParams.gtMaster = angular.copy(this.gtMaster);
    //         if (gtMasterParams.gtMaster.chDateCreat) {
    //             gtMasterParams.gtMaster.chDateCreat = this.dateToFrmtDate(gtMasterParams.gtMaster.chDateCreat);
    //         } else {
    //             gtMasterParams.gtMaster.chDateCreat = $('#chDateCreat').val() ? $('#chDateCreat').val() : null;
    //         }
    //         if (gtMasterParams.gtMaster.chDateAware) {
    //             gtMasterParams.gtMaster.chDateAware = this.dateToFrmtDate(gtMasterParams.gtMaster.chDateAware);
    //         } else {
    //             gtMasterParams.gtMaster.chDateAware = $('#chDateAware').val() ? $('#chDateAware').val() : null;
    //         }

    //         gtMasterParams.loginId = this.userData.loginId;
    //         gtMasterParams.businessUnit = this.userData.businessUnit;
    //         gtMasterParams.isChCreating = this.domain.isChCreating;
    //         gtMasterParams.isGtMasterUpdating = this.domain.isGtMasterUpdating;
    //         gtMasterParams.paDateCheckedStatus = this.paDateCheckedStatus;
    //         gtMasterParams.isPaCommentsUpdating = this.isPaCommentsUpdating;
    //         if (gtMasterParams.isPaCommentsUpdating) {
    //             gtMasterParams.paComments = this.paUpdatedComments;
    //         }
    //         gtMasterParams.toolNum = this.gtMaster.toolNum ? this.gtMaster.toolNum : 0;
    //         if (this.domain.isChCreating) {
    //             gtMasterParams.isSerialized = false;
    //             if (this.isTraceBySerial == true || this.isTraceBySerial == 'T') {
    //                 gtMasterParams.isSerialized = true;
    //             }
    //             gtMasterParams.isLotControlled = false;
    //             if (this.isTraceByLotDateHeat == true || this.isTraceByLotDateHeat == 'T') {
    //                 gtMasterParams.isLotControlled = true;
    //             }
    //         }
    //         gtMasterParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
    //         gtMasterParams.serialMaster = this.serialMasterList;

    //         if (cleanup) {
    //             if (!gtMasterParams.isChCreating) {
    //                 super.saveAndCleanup(gtMasterParams, cleanup);
    //             }
    //         } else {
    //             this.chIdentificationService.saveChIdentification(gtMasterParams)
    //                 .then(data => {
    //                     $log.info('Received: ', data);
    //                     let message = data.message;
    //                     if (message) {
    //                         this.handleValidationErrors(message);
    //                     } else {
    //                         this.getGtMasterInfo(data).then(() => {
    //                             //Can not save cutom element data without toolNum
    //                             // this.saveCustomElementsData();   //TODO
    //                             super.gtMasterDataWasSaved();
    //                             if (this.domain.isShopFloorCh) {
    //                                 this.$scope.$emit('UPDATE_STEP_CH_STATUS');
    //                             }
    //                         });
    //                     }
    //                 });
    //         }
    //     }
    // }

    // getGtMasterInfo(data) {
    //     let reqParams = {
    //         "chnumber": data && data.gtMaster ? data.gtMaster.chnumber : this.gtMaster.chnumber,
    //         "loginId": this.userData.loginId,
    //         "businessUnit": this.userData.businessUnit,
    //         "toolNum": data && data.gtMaster ? data.gtMaster.toolNum : this.gtMaster.toolNum,
    //         "siteCode": this.gtMaster.siteCode,
    //         "supplierNumber": this.gtMaster.chSupplier,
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
    //                 if (this.gtMaster.toolNum) {
    //                     this.domain.setGtMasterData(gtMasterData);
    //                     this.gtMaster = gtMasterData.gtMaster;
    //                     this.updateWithGtMaster(this.gtMaster);
    //                     this.formatDate();
    //                 } else {
    //                     this.domain.setGtMasterData(gtMasterData);
    //                     this.gtMaster = gtMasterData.gtMaster;
    //                     this.addNewGtMaster(this.gtMaster);
    //                     this.formatDate();
    //                 }
    //                 this.setAccess();
    //                 this.enableDisableFields();
    //                 this.disableChQtyFldIfSerialized();

    //                 if (this.isGtMasterUpdating) {
    //                     this.updateViews();
    //                     this.domain.isGtMasterUpdating = false;
    //                     this.isGtMasterUpdating = false;
    //                     this.isChCreating = false;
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
        this.domain.isChCreating = false;
        this.updateViews();
        // this.$state.go('app.nonconformance.chlist');
        super.navigateToPage('chlist');
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection = [this.criticalView, this.poDetailView, this.contractView, this.inventoryView, this.CHDrawerView, this.commentsView, this.revisionHistoryView];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        if (this.gtMaster.message) {
            this.warningMessage = this.gtMaster.message;
            angular.element('#warningMessGTMasterIdentification').modal('show');
        }
    }

    setIsStatusViewOnly(disabled) {
        this.isStatusViewOnly = disabled;
        if (this.isStatusViewOnly) {
            if (this.gtMaster && this.gtMaster.toolNum > 0) {
                super.unlockCh(this.gtMaster.toolNum);
            }
        }
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || super.objectIsEmpty(this.gtMaster);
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
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.gtMaster[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.gtMaster[element.bindValue] == undefined || this.gtMaster[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && this.gtMaster[element.bindValue] < element.minimum)
                    )))) {

            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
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

        if (!this.validData) {
            angular.element('#warningMessGTMasterIdentification').modal('show');
            return false;
        }

        if (this.gtMaster.chQtyCh > this.gtMaster.chLotQty) {
            this.lookUpUIElementById.chQtyCh.drawRedBorder = true;
            this.lookUpUIElementById.chLotQty.drawRedBorder = true;
            this.warningMessage = this.vari[0].CH_QTY_GREATER_THAN_LOT_QTY;
            this.focusId = 'chQtyCh';
            angular.element('#warningMessGTMasterIdentification').modal('show');
            return false;
        } else {
            this.lookUpUIElementById.chQtyCh.drawRedBorder = false;
        }

        return true;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        let self = this;
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([loadCustomElementPromise]).then(() => {
            let params = {
                "loginId": this.userData.loginId,
                "screenName": this.name,
                "typeCode": this.gtType.gtType,
                "typeRev": this.gtType.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([uiLayoutObj.criticalView, uiLayoutObj.poDetailView, uiLayoutObj.contractView, uiLayoutObj.inventoryView, uiLayoutObj.adminDrawerView, uiLayoutObj.commentsView, uiLayoutObj.revisionHistoryView]);
                        let allDefaultElements = super.createAndLoadLookUpMap([this.criticalView, this.poDetailView, this.contractView, this.inventoryView, this.CHDrawerView, this.commentsView, this.revisionHistoryView]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.poDetailView) {
                            this.poDetailView = this.mergeUiLayout(uiLayoutObj.poDetailView, this.poDetailView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.contractView) {
                            this.contractView = this.mergeUiLayout(uiLayoutObj.contractView, this.contractView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.inventoryView) {
                            this.inventoryView = this.mergeUiLayout(uiLayoutObj.inventoryView, this.inventoryView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.CHDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.CHDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.commentsView) {
                            this.commentsView = this.mergeUiLayout(uiLayoutObj.commentsView, this.commentsView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.revisionHistoryView) {
                            this.revisionHistoryView = this.mergeUiLayout(uiLayoutObj.revisionHistoryView, this.revisionHistoryView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.gtType.gtType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.poDetailView, this.contractView, this.inventoryView, this.CHDrawerView, this.commentsView, this.revisionHistoryView);
                let combinedArrayOfAllSection = [this.criticalView, this.poDetailView, this.contractView, this.inventoryView, this.CHDrawerView, this.commentsView, this.revisionHistoryView];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();
                this.enableDisableFields();
                if (this.gtMaster && this.gtMaster.toolNum > 0) {
                    if (!this.getIsStatusViewOnly()) {
                        super.lockCh(this.gtMaster.toolNum);
                    }
                }
                if (this.isFromChUIConfig) {
                    this.uiConfigSetup(); //Only for GtType maintenance
                }
                //TODO - Implement custom element data
                // this.loadCustomElementsData();
                this.updateViews();
            });
        });
    }

    setAccess() {
        if (this.isFromChUIConfig) {
            this.setIsStatusViewOnly(true);
        } else {
            let userCanEdit = (this.domain.userHasEditAccess && this.gtMaster && this.gtMaster.chStatus && (this.domain.isChCreating || !this.domain.gtMaster.recordAlreadyLocked));
            this.canEditWithoutReverse = false;
            this.canEditThisStatus = false;
            if (userCanEdit) {
                this.canEditThisStatus = (this.gtMaster.chStatus == "NEW" || this.gtMaster.chStatus == "WC");
                if (!this.canEditThisStatus) {
                    switch (this.gtMaster.chStatus) {
                        case "VD":
                            this.canEditWithoutReverse = false;
                            break;
                        case "CLS":
                            this.canEditWithoutReverse = (this.chPwAdmin.alwEditWoRevCls == 'T') ? true : false;
                            break;
                        default:
                            this.canEditWithoutReverse = (this.chPwAdmin.alwEditWoRev == 'T') ? true : false;
                    }
                }
            }
            if (!userCanEdit || !this.canEditThisStatus || (this.userData.restrictSupplier && this.gtMaster.chWhoResp && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.gtMaster.chWhoResp, this.enums.MODULE_NAME.CH))) {
                this.setScreenViewOnly();
            }
        }
    }

    /** Set element state based on CH type */
    setElementState(element, readOnlyValue, validateValue, forceRequired, editWoRevValue) {
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse));
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.CHDrawerView.length; i++) {
                let hiddenElement = this.CHDrawerView[i];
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
                this.criticalView = this.criticalView.filter(function (el) { return el.id != element; });
                this.poDetailView = this.poDetailView.filter(function (el) { return el.id != element; });
                this.contractView = this.contractView.filter(function (el) { return el.id != element; });
                this.inventoryView = this.inventoryView.filter(function (el) { return el.id != element; });
                this.CHDrawerView.push(elmentToMove);
                this.commentsView = this.commentsView.filter(function (el) { return el.id != element; });
                this.revisionHistoryView = this.revisionHistoryView.filter(function (el) { return el.id != element; });
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        let lotQtyReadonly = (this.gtType.lockChLotQty == 'T' && !this.domain.isChCreating) || (this.gtType.lockChLotQty == 'T' && this.isFromChUIConfig) ? 'T' : 'F';
        this.setElementState("chSummary", "F", "O", this.gtType.forceChSummary);
        this.setElementState("chQtyCh", "F", "O", this.gtType.reqComplaintQuantity);           
        this.setElementState("customerNumber", "F", this.gtType.customerValidate, "F");
        this.setElementState("customerType", "F", this.gtType.customerTypeValidate, "F");
        this.setElementState("sourceCode", "F", this.gtType.sourceValidate, "F");
        this.setElementState("fracasIdentifier", "F", this.gtType.validateFracasIdentifier, "F");
        this.setElementState("institution", "F", this.gtType.institutionValidate, "F");
        this.disableChQtyFldIfSerialized();
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for GtType setup, it doesn't update the actual value in GtType object. So we have to manualy update the GtType in domain object */
    updateGtType(scope) {
        let self = scope;
        self.gtType.forceChSummary = self.lookUpUIElementById.chSummary.isLocked ? "T" : "F";
        self.gtType.reqComplaintQuantity = self.lookUpUIElementById.chQtyCh.isLocked ? "T" : "F";
        self.gtType.customerValidate = self.lookUpUIElementById.customerNumber.validationType;
        self.gtType.customerTypeValidate = self.lookUpUIElementById.customerType.validationType;
        self.gtType.sourceValidate = self.lookUpUIElementById.sourceCode.validationType;
        self.gtType.validateFracasIdentifier = self.lookUpUIElementById.fracasIdentifier.validationType;
        self.gtType.institutionValidate = self.lookUpUIElementById.institution.validationType;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [this.criticalView, this.poDetailView, this.contractView, this.inventoryView, this.CHDrawerView, this.commentsView, this.revisionHistoryView];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the gtType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [this.criticalView, this.poDetailView, this.contractView, this.inventoryView, this.CHDrawerView, this.commentsView, this.revisionHistoryView];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateGtType);
    }


    assignViewDataSources(criticalView, poDetailView, contractView, inventoryView, CHDrawerView, commentsView, revisionHistoryView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(contractView);
        this.assignUILayoutDataSources(poDetailView);
        this.assignUILayoutDataSources(inventoryView);
        this.assignUILayoutDataSources(CHDrawerView);
        this.assignUILayoutDataSources(commentsView);
        this.assignUILayoutDataSources(revisionHistoryView);
    }

    dataModified() {
        if (this.gtMaster.toolNum && !this.dataLoading) {
            this.domain.isGtMasterUpdating = true;
        }
    }

    defaultUiFields() {
        this.GTDrawerView = [

        ];

        this.criticalView = [
            {
                "id": "gtype",
                "elementType": "input",
                "displayLabelID": "ASSET_TYPE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "gtype",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "stockRoom",
                "elementType": "input",
                "displayLabelID": "STOCK_ROOM",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "stockRoom",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "customdian",
                "elementType": "input",
                "displayLabelID": "CUSTODIAN",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "customdian",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "toolNum",
                "elementType": "input",
                "displayLabelID": "ASSET_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "toolNum",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "toolNumDesc",
                "elementType": "input",
                "displayLabelID": "DESCRIPTION",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "toolNumDesc",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "gaugeIdentity",
                "elementType": "input",
                "displayLabelID": "TOOL_IDENTITY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "gaugeIdentity",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "cmsNumber",
                "elementType": "input",
                "displayLabelID": "CMS_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "cmsNumber",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "testStationNum",
                "elementType": "input",
                "displayLabelID": "TEST_STATION_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "testStationNum",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "fixedAssetNumber",
                "elementType": "input",
                "displayLabelID": "FIXED_ASSET_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "fixedAssetNumber",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "natoStockroomNumber",
                "elementType": "input",
                "displayLabelID": "NATO_STOCKROOM_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "natoStockroomNumber",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "nationalStockroomNumber",
                "elementType": "input",
                "displayLabelID": "NATIONAL_STOCKROOM_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "nationalStockroomNumber",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "otherStockroomNumber",
                "elementType": "input",
                "displayLabelID": "OTHER_STOCKROOM_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "otherStockroomNumber",
                "ngChangeEventName": "dataModified"
            },
            {
                "id":                "location",
                "elementType":       "codeWithDescription",
                "displayLabelID":    "STOCK_ROOM_LOCATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "domain.gtMaster",
                "dropdownselection": "gtLocations",
                "bindValue":         "location",
                "codePropertyName":  "location",
                "descriptionPropertyName":  "locationDesc",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false
            },
            {
                "id":                "locationCmnts",
                "elementType":       "input",
                "displayLabelID":    "LOCATION_COMMENTS",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "domain.gtMaster",
                "dropdownselection": "gtLocations",
                "bindValue":         "locationCmnts",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false
            },
            {
                "id":                "category",
                "elementType":       "codeWithDescription",
                "displayLabelID":    "CATEGORY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "domain.gtMaster",
                "dropdownselection": "gtCategoryList",
                "bindValue":         "category",
                "codePropertyName":  "category",
                "descriptionPropertyName":  "categoryDesc",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false
            },
            {
                "id": "partNumber",
                "elementType": "searchableinput",
                "displayLabelID": "PART_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "partNumber",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openPartNumberFindForm"
            },
            {
                "id": "modelNum",
                "elementType": "input",
                "displayLabelID": "MODEL_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "modelNum",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "rangeNum",
                "elementType": "input",
                "displayLabelID": "RANGE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "rangeNum",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "subdivided",
                "elementType": "input",
                "displayLabelID": "SUBDIVIDED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "subdivided",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "accuracy",
                "elementType": "input",
                "displayLabelID": "ACCURACY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "accuracy",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "fixedAssetNumber",
                "elementType": "input",
                "displayLabelID": "FIXED_ASSET_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "fixedAssetNumber",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "firmwareRevision",
                "elementType": "input",
                "displayLabelID": "FIRMWARE_REVISION",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "firmwareRevision",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "gtStatusCode",
                "elementType": "input",
                "displayLabelID": "ASSET_STATUS",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "gtStatusCode",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "locationCode",
                "elementType": "searchableinput",
                "displayLabelID": "LOCATION_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "locationCode",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openPartNumberFindForm"
            },
            {
                "id": "dateService",
                "elementType": "input",
                "displayLabelID": "PLACED_IN_SERVICE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "dateService",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "technician",
                "elementType": "searchableinput",
                "displayLabelID": "TECHNICIAN",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "technician",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openPartNumberFindForm",
                "isDrilldown": true,
                "drilldownClickEventName": "drilldownTechnician",
            },
            {
                "id": "skillLevel",
                "elementType": "searchableinput",
                "displayLabelID": "SKILL_LEVEL",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "skillLevel",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openSkillLevelFindForm"
            },
            {
                "id": "toolNumCost",
                "elementType": "input",
                "displayLabelID": "ASSET_NUMBER_COST",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "toolNumCost",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "toolNumCost",
                "elementType": "input",
                "displayLabelID": "ASSET_NUMBER_COST",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "toolNumCost",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "manufacturer",
                "elementType": "searchableinput",
                "displayLabelID": "MANUFACTURER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "manufacturer",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openManufacturerFindForm"
            },
            {
                "id": "manufacturerSn",
                "elementType": "input",
                "displayLabelID": "MANUFACTURER_SN",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "manufacturerSn",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "environmentNum",
                "elementType": "date",
                "displayLabelID": "ENVIRONMENT_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "environmentNum",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "associatedTo",
                "elementType": "input",
                "displayLabelID": "USED_ON",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "associatedTo",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "lastActivityDate",
                "elementType": "date",
                "displayLabelID": "DATE_LAST_ACTIVE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "lastActivityDate",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "delinqNoticeDate",
                "elementType": "date",
                "displayLabelID": "DATE_DELINQUENCY_NOTICE_SENT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "delinqNoticeDate",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "delinqNoticeSent",
                "elementType": "checkbox",
                "displayLabelID": "DELINQUENCY_NOTICE_SENT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "delinqNoticeSent",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "toolQuantity",
                "elementType": "number",
                "displayLabelID": "QUANTITY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "toolQuantity",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "unitOfMeasure",
                "elementType": "input",
                "displayLabelID": "UNIT_OF_MEASURE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "unitOfMeasure",
                "ngChangeEventName": "dataModified"
            }
        ];

        this.poDetailView = [
            {
                "id": "poNumber",
                "elementType": "input",
                "displayLabelID": "PO_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "poNumber",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "lineNumber",
                "elementType": "input",
                "displayLabelID": "PO_LINE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "lineNumber",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "purchaseDate",
                "elementType": "date",
                "displayLabelID": "DATE_OF_PO",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "purchaseDate",
                "ngChangeEventName": "dataModified"
            }
        ];

        this.contractView = [
            {
                "id": "owningContract",
                "elementType": "searchableinput",
                "displayLabelID": "OWNING_CONTRACT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "owningContract",
                "ngChangeEventName": "dataModified",
                "ngClickEventName" : "openPartNumberFindForm"
            }, 
            {
                "id": "contractAuthDoc",
                "elementType": "input",
                "displayLabelID": "AUTHORIZING_DOCUMENT_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "contractAuthDoc",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "owningOrganization",
                "elementType": "searchableinput",
                "displayLabelID": "CUSTOMER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "owningOrganization",
                "ngChangeEventName": "dataModified",
                "ngClickEventName" : "openCustomerFindForm"
            }, 
            {
                "id": "contractPostDate",
                "elementType": "date",
                "displayLabelID": "CONTRACT_POST_DATE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "contractPostDate",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "contractAuthDate",
                "elementType": "date",
                "displayLabelID": "CONTRACT_AUTH_DATE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "contractAuthDate",
                "ngChangeEventName": "dataModified"
            }
        ];

        this.inventoryView = [
            {
                "id": "invDate",
                "elementType": "date",
                "displayLabelID": "DATE_OF_INVENTORY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "invDate",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "invPostDate",
                "elementType": "date",
                "displayLabelID": "DATE_INVENTORY_POSTED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "invPostDate",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "invRefDoc",
                "elementType": "date",
                "displayLabelID": "AUTHORIZING_DOCUMENT_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "invRefDoc",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "invRefDocDate",
                "elementType": "date",
                "displayLabelID": "DATE_OF_AUTHORIZING_DOCUMENT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "invRefDocDate",
                "ngChangeEventName": "dataModified"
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
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "commentText",
                "attachmentSettingsName":  "commentAttachSettings",
                "attachmentSaveEventName": "saveCommentAttachments",
                "ngChangeEventName":       "updateCommentText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm"
            },
            {
                "id":                      "catalogText",
                "elementType":             "textarea",
                "displayLabelID":          "CATALOG",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "domain.gtMaster",
                "bindValue":               "catalogText",
                "ngChangeEventName":       "updateCatalogText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm"
            }
        ];

        this.revisionHistoryView = [
            {
                "id": "whoModified",
                "elementType": "input",
                "displayLabelID": "REVISED_BY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "whoModified",
                "ngChangeEventName": "dataModified",
                "isDrilldown": true,
                "drilldownClickEventName": "drilldownUser",
            },
            {
                "id": "dateModified",
                "elementType": "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "dateModified",
                "ngChangeEventName": "dataModified"
            },
            {
                "id": "revision",
                "elementType": "input",
                "displayLabelID": "REVISION",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "domain.gtMaster",
                "bindValue": "revision",
                "ngChangeEventName": "dataModified"
            }
        ]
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
        if (this.domain.isChCreating) {
            this.domain.gtMaster.chAuthor = this.userData.loginId;
            this.domain.gtMaster.chWhoResp = this.userData.loginId;
            this.domain.gtMaster.chDateCreat = this.getCurrentDate();
            this.domain.gtMaster.chDateAware = this.getCurrentDate();
            this.domain.gtMaster.customerNumber = this.userData.restrictCustomer;
            this.domain.gtMaster.customerType = this.gtType.dfltCustomerType;
            this.domain.gtMaster.sourceCode = this.gtType.dfltSourceCode;
            this.domain.gtMaster.chQtyCh = this.gtType.dfltChQtyCh;
            this.domain.gtMaster.chnumber = this.gtType.gtType + '-NEW'
            this.domain.gtMaster.systemic = "T";
            this.domain.gtMaster.chStatus = 'NEW';
            this.domain.gtMaster.chRev = 'A';
            this.domain.gtMaster.revision = 1;
            this.setHeaderInfo( this.domain.gtMaster, this.parentScope );
        }
        this.formatDate();
        this.loadUILayout();
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.domain.gtMaster.chDateCreat = this.domain.gtMaster.chDateCreat ? this.frmtDateToDate(this.domain.gtMaster.chDateCreat) : null;
        this.domain.gtMaster.chDateAware = this.domain.gtMaster.chDateAware ? this.frmtDateToDate(this.domain.gtMaster.chDateAware) : null;
    }

    populateCodes() {
        let self = this;
        if(this.domain.gtMaster.customerTypes) {
            this.domain.gtMaster.customerTypeList = this.domain.gtMaster.customerTypes;
        } else {
            let params = {
                "rStatus": "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getCustomerTypeList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    self.domain.gtMaster.customerTypeList = data.data.customerTypeList;
                }
            });
        }

        this.domain.gtMaster.fracasIdentifierList = [""];

        if (!super.objectIsEmpty(this.domain.gtMaster) && this.domain.gtMaster.gFracasIdentifierList) {
            this.domain.gtMaster.gFracasIdentifierList.forEach(function (code) {
                self.domain.gtMaster.fracasIdentifierList.push(code.fracasIdentifier);
            });
        } else {
            let params = {
                "rStatus": "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getFracasIdentifierList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    data.data.fracasIdentifierStringList.forEach(function (code) {
                        self.domain.gtMaster.fracasIdentifierList.push(code);
                    });
                }
            });
        }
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
        this.saveGtType().then(success => {
            if (success) {
                this.updateRecordsToElementsRelation();
                let gtType = this.gtType.gtType;
                let typeRev = this.gtType.typeRev;
                let criticalView = this.getViewWithoutDataSources(this.criticalView);
                let poDetailView = this.getViewWithoutDataSources(this.poDetailView);
                let contractView = this.getViewWithoutDataSources(this.contractView);
                let inventoryView = this.getViewWithoutDataSources(this.inventoryView);
                let CHDrawerView = this.getViewWithoutDataSources(this.CHDrawerView);

                let uiLayout = { "criticalView": criticalView, "poDetailView": poDetailView, "contractView": contractView, "inventoryView": inventoryView, "adminDrawerView": CHDrawerView };
                let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

                let params = {
                    "loginId": this.userData.loginId,
                    "screenName": this.name,
                    "typeCode": gtType,
                    "typeRev": typeRev,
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
            }
        });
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

    changeState() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            this.$state.go(this.goingToStateWithoutSaving, {});
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (this.domain.gtMaster) {
            switch (eventType) {
                case "stateChange":
                    if (event) {
                        //Need to show warning when user wants to navigate to different screen without creating a CH
                        if (!this.isFromChUIConfig && !this.domain.gtMaster.toolNum && !this.continueWithoutSaving) {
                            this.goingToStateWithoutSaving = super.getGoingToState();
                            event.preventDefault();
                            doLogout = false;
                            this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                            angular.element('#warnOnUnSavedData').modal('show');
                            break;
                        }
                    }
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    if ((!super.getGoingToState().includes("app.complainthandling") || super.getGoingToState().includes("app.complainthandling.chlist")) && this.domain.gtMaster && this.domain.gtMaster.toolNum > 0) {
                        super.unlockCh(this.domain.gtMaster.toolNum);
                    }
                    doLogout = false;
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler":
                case "tip:logout":
                    $log.info("unloadHandler");
                    super.cleanup();
                    if (this.domain.gtMaster && this.domain.gtMaster.toolNum > 0) {
                        this.saveGtMasterDataToDb(true);
                        super.unlockCh(this.domain.gtMaster.toolNum);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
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

}

export default GTMasterIdentificationController;
