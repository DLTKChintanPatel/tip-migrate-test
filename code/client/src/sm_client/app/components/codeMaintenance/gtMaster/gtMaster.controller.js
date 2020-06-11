// LINT_TAG 883DEF6E231EECFF46154D5F7B71CA01DDF5FFD4482E9FF2E3427A0C0298B9E0
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class GTMasterController extends CodeMaintenanceController {
    constructor(gtmasterservice, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super('gtMaster', dataService, gtmasterdomain, $state, $stateParams, $q, $scope);
        this.domain = gtmasterdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.gtMasterService = gtmasterservice;
        this.vari = this.dataService.returnLanguage();
        this.focusId = "";
        this.messageDialogBoxService = messageDialogBoxService;
        this.notificationService = notificationService;
        this.domain.enablePrintLable = false;

        if (this.$state.current.name.includes("gtmasteridentification")) {
            this.domain.enablePrintLable = true;
        }

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else if (!$stateParams) {
            this.domain.viewOnly = !(this.getUserHasEditAccess());
        } else {
            this.domain.viewOnly = true;
        }
        this.domain.userHasEditAccess = this.getUserHasEditAccess( this );
        this.domain.userHasViewAccess = this.getUserHasViewAccess(this);
        let self = this;

        this.getAssetStatusList();

        // if (this.userData.gtData && (!this.domain.userData || (this.domain.userData.gtData.gtype != this.userData.gtData.gtype || this.domain.userData.gtData.stockRoom != this.userData.gtData.stockRoom))) {
        //     this.domain.userData = angular.copy(this.userData);
        // }

        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', () => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    getUserHasEditAccess ( thisScope ) {
        return ( !thisScope.objectIsEmpty( thisScope.userData.menuAccessMap.GTfrmGtMaintBase231 ) && thisScope.userData.menuAccessMap.GTfrmGtMaintBase231.accessType == 'E' );
    }

    getUserHasViewAccess(thisScope) {
        return (!thisScope.objectIsEmpty(thisScope.userData.menuAccessMap.GTfrmGtMaintBase231) && thisScope.userData.menuAccessMap.GTfrmGtMaintBase231.accessType == 'V');
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    // saveData(record) {

    //     let params = record;
    //     params.isNew = this.domain.newRecord;

    //     this.saveUpdateGTMaster(params)
    //     .then(data => {
    //         $log.info('saveUpdateGTMaster: ', data);
    //         if (data.message) {
    //             this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
    //             angular.element('#warningMessGTMasterFormView').modal('show');
    //         } else {
    //             if (this.domain.newRecord == true) {
    //                 //this.domain.originalGridData.push(data.assetRecord);
    //                 // this.domain.originalGridData.push(data.category);
    //                 // this.domain.originalGridData.push(data.categoryDesc);
    //                 // this.domain.currentRecordIndex = (this.domain.originalGridData.length - 1);
    //             } else {
    //                 // this.domain.originalGridData[this.domain.currentRecordIndex].category   = data.category;
    //                 // this.domain.originalGridData[this.domain.currentRecordIndex].categoryDesc   = data.categoryDesc;
    //             }
    //             this.domain.saveCancel();
    //             this.segmentScope.$broadcast('RECORD_CHANGED');
    //         }
    //     });

    // }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
            this.segmentScope.$broadcast('CANCEL_DATA');
            this.unlockGtMaster(this.domain.gtMaster.toolNum);
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        // this.getGtType().then(() => {    //TODO Remove
        this.navToFormViewTab(true, { "creationInitiated": true });
        // this.segmentScope.$broadcast('CREATE_DATA');
        // })
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    getGtType() {
        let params = {
            "gtType":       this.userData.gtData.gtype,
            "businessUnit": this.userData.businessUnit
        };
        var self = this;
        return this.dataService.getGtType(params)
            .then(data => {
                $log.info("getGtType result: ", data);
                if (data.data.message) {
                    self.warningMessage = self.getVariMessage(data.data.message);
                    angular.element('#warningMessGTMasterFormView').modal('show');
                } else {
                    self.userData.gtData.gtTypeObj = data.data.gtType;
                    self.gtType = self.userData.gtData.gtTypeObj;
                    self.domain.gtType = self.gtType;
                }
            });
    }

    getAssetClassificationList() {
        if (!this.domain.assetClassificationList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.listAssetClassification( params )
                .then( data => {
                    data = data.data;
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessGTMasterIdentification').modal('show');
                    } else {
                        this.domain.assetClassificationList = data.gtToolClassList;
                        this.domain.gtMaster.assetClassificationList = data.gtToolClassList;
                    }
                } );
        } else {
            this.domain.gtMaster.assetClassificationList = this.domain.assetClassificationList;
            this.domain.gtMaster.assetClassificationList.sort((a, b) => (a.toolClass > b.toolClass) ? 1 : -1);
        }
    }

    getAssetStatusList() {
        if (!this.domain.assetStatusList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getAssetStatusList( params )
                .then( data => {
                    data = data.data;
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessGTMasterIdentification').modal('show');
                    } else {
                        this.domain.assetStatusList = data.statusList;
                        if (this.domain.gtMaster ) {
                            this.domain.gtMaster.assetStatusList = data.statusList;
                            this.domain.gtMaster.assetStatusList.sort((a, b) => (a.gtStatusCode > b.gtStatusCode) ? 1 : -1);
                        }

                        this.generateListStatusWithRecalDueDate();
                    }
                } );
        } else {
            if (this.domain.gtMaster ) {
                this.domain.gtMaster.assetStatusList = this.domain.assetStatusList;
                this.domain.gtMaster.assetStatusList.sort((a, b) => (a.gtStatusCode > b.gtStatusCode) ? 1 : -1);
            }
            this.generateListStatusWithRecalDueDate();
        }
    }

    getFedSupplyCodeList() {
        if (!this.domain.fedSupplyCodeList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.listFederalSupplyCode( params )
                .then( data => {
                    data = data.data;
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessGTMasterIdentification').modal('show');
                    } else {
                        this.domain.fedSupplyCodeList = data.gtFedSupplyCodeList;
                        this.domain.gtMaster.fedSupplyCodeList = data.gtFedSupplyCodeList;
                        this.domain.gtMaster.fedSupplyCodeList.sort((a, b) => (a.fedSupplyCode > b.fedSupplyCode) ? 1 : -1);
                    }
                } );
        } else {
            this.domain.gtMaster.fedSupplyCodeList = this.domain.fedSupplyCodeList;
            this.domain.gtMaster.fedSupplyCodeList.sort((a, b) => (a.fedSupplyCode > b.fedSupplyCode) ? 1 : -1);
        }
    }

    getFedSupplyClassificationList() {
        if (!this.domain.fedSupplyClassificationList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.listFederalSupplyClassification( params )
                .then( data => {
                    data = data.data;
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessGTMasterIdentification').modal('show');
                    } else {
                        this.domain.fedSupplyClassificationList = data.gtFedSupplyClassList;
                        this.domain.gtMaster.fedSupplyClassificationList = data.gtFedSupplyClassList;
                        this.domain.gtMaster.fedSupplyClassificationList.sort((a, b) => (a.fedSupplyClass > b.fedSupplyClass) ? 1 : -1);
                    }
                } );
        } else {
            this.domain.gtMaster.fedSupplyClassificationList = this.domain.fedSupplyClassificationList;
            this.domain.gtMaster.fedSupplyClassificationList.sort((a, b) => (a.fedSupplyClass > b.fedSupplyClass) ? 1 : -1);
        }
    }

    getSecurityClassificationList() {
        if (!this.domain.securityClassificationList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.listIndustrialSecurityClassification( params )
                .then( data => {
                    data = data.data;
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessGTMasterIdentification').modal('show');
                    } else {
                        this.domain.securityClassificationList = data.gtIndustrialSecClassList;
                        this.domain.gtMaster.securityClassificationList = data.gtIndustrialSecClassList;
                        this.domain.gtMaster.securityClassificationList.sort((a, b) => (a.industrialSecClass > b.industrialSecClass) ? 1 : -1);
                    }
                } );
        } else {
            this.domain.gtMaster.securityClassificationList = this.domain.securityClassificationList;
            this.domain.gtMaster.securityClassificationList.sort((a, b) => (a.industrialSecClass > b.industrialSecClass) ? 1 : -1);
        }
    }

    deleteSegment() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "toolNum":      this.domain.currentSelectedRecord.toolNum,
            "isDeleting":   true
        };

        this.deleteReactiveGtMaster(params)
            .then(data => {
                $log.info('deleteReactiveGtMaster: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterFormView').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = {};
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            });
    }

    reactivateSegment() {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "toolNum":        this.domain.currentSelectedRecord.toolNum,
            "isReactivating": true,
        };
        this.deleteReactiveGtMaster(params)
            .then(data => {
                $log.info('deleteReactiveGtMaster: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMaster').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = {};
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            });
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev() {
        return (this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.originalGridData.length - 1)) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.gtmaster.gtmastergridview');
    }

    navToQueryTab() {
        this.$state.go('app.gtmaster.gtmastergridview');
    }

    navToFormViewTab( forceReload, params ) {
        let pagePath = 'app.gtmaster.gtmasteridentification';
        if (forceReload) {
            this.$state.go(pagePath, params, { "reload": pagePath } );
        } else {
            this.$state.go(pagePath, params);
        }
    }

    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    saveUpdateGTMaster(params) {
        return this.dataService.saveUpdateGTMaster(params).then(result => result.data);
    }

    deleteReactiveGtMaster(params) {
        return this.dataService.deleteReactiveGtMaster(params).then(result => result.data);
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            angular.element('#warningMessGTMasterIdentification').modal('show');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N') {
                    this.validData = false;
                    // Have to handle FORCE_MATCHING_PART differently
                    if (key == 'chRcvrWoPn') {
                        errorMsg = this.vari[0].RCVR_WO_PN_ERROR;
                        this.focusId = 'workOrder';
                    } else {
                        let item = this.lookUpUIElementById[key];
                        if (item) {
                            item.drawRedBorder = true;
                            str = this.vari[0].ENTER_VALID_VARIABLE;
                            errorMsg += str.replace("%1%", this.vari[0][item.displayLabelID]) + '\n';
                            if (this.focusId == "") {
                                this.focusId = key;
                            }
                        } else {
                            let itemValidateElement = this.validateLookupElementbyId();
                            if (itemValidateElement[key]) {
                                key = itemValidateElement[key];
                                str = this.vari[0].ENTER_VALID_VARIABLE;
                                if (errorMsg != "") {
                                    errorMsg += ', ' +  str.replace("%1%", key) ;
                                } else {
                                    errorMsg += str.replace("%1%", key);
                                }
                            } else {
                                str = this.vari[0].ENTER_VALID_VARIABLE;
                                if (errorMsg != "") {
                                    errorMsg += ', ' +  str.replace("%1%", key) ;
                                } else {
                                    errorMsg += str.replace("%1%", key);
                                }
                            }
                        }
                    }
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#warningMessGTMasterIdentification').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    validateLookupElementbyId () {
        let elementDisplayId = {
            "fedSupplyCode":  this.vari[0].FEDERAL_SUPPLY_CODE,
            "fedSupplyClass": this.vari[0].FEDERAL_SUPPLY_CLASSIFICATION,
            "commRefNum":     this.vari[0].PROCEDURE_CODE,
            "partNumber":     this.vari[0].PART_NUMBER,
            "toolClass":      this.vari[0].ASSET_CLASSIFICATION,
        };
        return elementDisplayId;
    }

    clickWarningYes() {
        // if (this.addingAssociatedWO) {
        //     this.deleteAssocWOClickYes();
        // } else {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        angular.element('#warningMessYesNoGtIdent').modal('hide');
        this.showNextWarningMessage();
        // }
    }

    clickWarningNo() {
        angular.element('#warningMessYesNoGtIdent').modal('hide');
        this.doFocus();
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];
            this.focusId = key;
            this.warningMessage = this.vari[0].YES_NO_VARIABLE;
            this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID]);
            angular.element('#warningMessYesNoGtIdent').modal('show');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveGtMasterDataToDb();
            return true;
        }
    }

    gtStatusCodeUpdated() {
        this.domain.gtMaster.gtStatusCodeUpdated = true;
        var result = this.domain.gtMaster.assetStatusList.filter(obj => {
            return obj.gtStatusCode === this.domain.gtMaster.gtStatusCode;
        });
        let gtPwadmin = this.userData.gtData.gtPwadmin || {};
        if (result.length > 0 && (result[0].recalcCalDueChkOutEmp === "T" || result[0].recalcCalDueChkOutSup === "T" || result[0].recalcCalDueTransOut === "T")) {
            this.domain.gtMaster.recalcCalDue = "T";
            if (gtPwadmin && gtPwadmin.allowEditRecalcDueDate == 'F') {
                this.dataService.getCurrentDBTime()
                    .then(data => {
                        $log.info('Received: ', data);
                        let message = data.data.message;
                        if (message) {
                            this.handleValidationErrors(message);
                        } else {
                            this.domain.gtMaster.recalcCalStatusDate = this.frmtDateToDate(data.data.currentDate);
                        }
                    });
            } else {
                this.domain.gtMaster.recalcCalStatusDate = null;
            }
        } else {
            this.domain.gtMaster.recalcCalDue = "F";
            this.domain.gtMaster.recalcCalStatusDate = null;
        }
        // this.domain.gtMaster.recalcCalStatusDate
        //just default record to date no need to force user to put in date
        //this.setElementState("recalcCalStatusDate", gtPwadmin.allowEditRecalcDueDate == 'T' ? 'F' : 'T', "O", this.domain.gtMaster.recalcCalDue);
        this.dataModified();
    }

    saveGtMasterDataToDb(cleanup) {
        if ( this.domain.gtMaster && this.domain.gtMaster.gtStatusCode && this.domain.gtMaster.gtStatusCodeUpdated ) {
            let notAllowdedTransaction = [ 'OC', 'OE', 'OS', 'TO', 'IC', 'IE', 'IS', 'TI' ];
            if (notAllowdedTransaction.indexOf(this.domain.gtMaster.gtStatusCode) >= 0) {
                this.warningMessage = this.vari[0].ASSET_TRANSACTION_IS_NOT_ALLOWED_IN_THIS_SCREEN;
                this.focusId = 'gtStatusCode';
                angular.element('#warningMessGTMasterIdentification').modal('show');
                return;
            }
        }
        if (this.domain.newRecord || this.domain.recordEdited || cleanup) {
            let gtMasterParams = {};
            gtMasterParams = angular.copy(this.domain.gtMaster);
            gtMasterParams.lastActivityDate = this.dateToFrmtDate(gtMasterParams.lastActivityDate);
            gtMasterParams.lastCalDate = this.dateToFrmtDate(gtMasterParams.lastCalDate);
            gtMasterParams.calDueDate = this.dateToFrmtDate(gtMasterParams.calDueDate);
            gtMasterParams.statusCodeDate = this.dateToFrmtDate(gtMasterParams.statusCodeDate);
            gtMasterParams.delinqNoticeDate = this.dateToFrmtDate(gtMasterParams.delinqNoticeDate);
            gtMasterParams.purchaseDate = this.dateToFrmtDate(gtMasterParams.purchaseDate);
            gtMasterParams.freqChangeDate = this.dateToFrmtDate(gtMasterParams.freqChangeDate);
            gtMasterParams.escCalibDate = this.dateToFrmtDate(gtMasterParams.escCalibDate);
            gtMasterParams.escTransDate = this.dateToFrmtDate(gtMasterParams.escTransDate);
            gtMasterParams.contractAuthDate = this.dateToFrmtDate(gtMasterParams.contractAuthDate);
            gtMasterParams.contractPostDate = this.dateToFrmtDate(gtMasterParams.contractPostDate);
            gtMasterParams.dueDate = this.dateToFrmtDate(gtMasterParams.dueDate);
            gtMasterParams.invDate = this.frmtDateDetailedToDate(gtMasterParams.invDate, true);
            gtMasterParams.invRefDocDate = this.dateToFrmtDate(gtMasterParams.invRefDocDate, true);
            gtMasterParams.invPostDate = this.frmtDateDetailedToDate(gtMasterParams.invPostDate, true);
            gtMasterParams.dateService = this.dateToFrmtDate(gtMasterParams.dateService);
            gtMasterParams.dateService = this.dateToFrmtDate(gtMasterParams.dateService);
            gtMasterParams.recalcCalStatusDate = this.dateToFrmtDate(gtMasterParams.recalcCalStatusDate);
            gtMasterParams.dateConfirmed = this.dateToFrmtDate(gtMasterParams.dateConfirmed);
            gtMasterParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
            gtMasterParams.isNew = this.domain.newRecord;
            if (!cleanup || !gMasterParams.newRecord) {
                this.dataService.saveUpdateGTMaster(gtMasterParams)
                    .then(data => {
                        $log.info('Received: ', data);
                        let message = data.data.message;
                        if (message) {
                            if (!cleanup) {
                                if (message == "DUPLICATE_GTMASTER") {
                                    this.focusId = 'toolNum';
                                    this.warningMessage = this.vari[0].DUPLICATE_GTMASTER;
                                    angular.element('#warningMessGTMasterIdentification').modal('show');
                                } else {
                                    this.handleValidationErrors(message);
                                }
                            }
                        } else {
                            this.unlockGtMaster(this.domain.gtMaster.toolNum);
                            this.domain.gtMaster = data.data;
                            this.domain.currentSelectedRecord = angular.copy(this.domain.gtMaster);
                            this.domain.gtMasterOrig = angular.copy(this.domain.gtMaster);
                            if ( this.domain.newRecord == true ) {
                                this.domain.originalGridData.push( this.domain.gtMaster );
                                this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                            } else {
                                this.domain.originalGridData[this.domain.currentRecordIndex] = this.domain.gtMaster;
                            }
                            //Reset the flags
                            this.domain.saveCancel();
                            this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                            this.segmentScope.$broadcast('RECORD_CHANGED');
                        }
                    });
            }
        }
    }

    lockGtMaster(toolNum) {
        if (this.domain.lockedToolNum != toolNum || this.domain.lockedByOther) {
            let params = {
                "loginId":      this.userData.loginId,
                "lockValue":    toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.lockGtMaster(params).then( result => {
                if ( result.data && result.data && result.data.lockStatus && result.data.lockStatus.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data.lockStatus);
                    this.domain.lockedByOther = false;
                }
            });
            this.domain.lockedToolNum = toolNum;
        }
    }

    unlockGtMaster(toolNum) {
        let params = {
            "loginId":      this.userData.loginId,
            "lockValue":    toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.unlockGtMaster(params);
        this.domain.lockedToolNum = 0;
    }

    checkRecordLockStatus(toolNum) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockValue":    toolNum,
            "moduleCode":   "GT"
        };
        return this.dataService.recordLockStatusWithValue(params).then( result => {
            if ( result.data.isLocked && result.data.lockedBy != this.userData.loginId) {
                this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data);
                this.domain.lockedByOther = true;
            } else if ( result.data.isLocked && result.data.lockedBy == this.userData.loginId) {
                this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data);
                this.domain.lockedByOther = false;
            }
            return result.data;
        });
    }

    checkEnableLock () {
        if (this.$state.current.name.includes("app.gtmaster.gtmastergridview") ||
            this.$state.current.name.includes('app.gtmaster.gtmastertoolusage') ||
            this.$state.current.name.includes('app.gtmaster.gtmasterviewtransaction') ||
            this.$state.current.name.includes("app.gtmaster.gtmasterrevisionhistory")) {
            return false;
        } else {
            return true;
        }
    }

    checkNotGoingToLockedState() {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum &&
            (!super.getGoingToState().includes("app.gtmaster") ||
            super.getGoingToState().includes("app.gtmaster.gtmastergridview") ||
            super.getGoingToState().includes('app.gtmaster.gtmastertoolusage') ||
            super.getGoingToState().includes('app.gtmaster.gtmasterviewtransaction') ||
            super.getGoingToState().includes("app.gtmaster.gtmasterrevisionhistory"))) {
            this.unlockGtMaster(this.domain.gtMaster.toolNum);
            this.notificationService.unsubscribe("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this);
        }
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = angular.copy(message);
            this.domain.lockedByOther = true;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            });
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

    generateListStatusWithRecalDueDate() {
        this.recalStatusList = [];
        this.recalStatusList = this.domain.assetStatusList.filter(row => row.recalcCalDueChkOutEmp == 'T' || row.recalcCalDueChkOutSup == 'T' || row.recalcCalDueTransOut == 'T').map(ele => ele.gtStatusCode);
    }

    checkIfSelectedGtMasterHasReadOnlyToolStatus() {
        let readOnly = false;
        if (this.recalStatusList && this.recalStatusList.length > 0 && this.userData.gtData && this.domain.currentSelectedRecord && this.userData.gtData.gtPwadmin && this.userData.gtData.gtPwadmin.allowMaintainRecalcStatus == 'F') {
            if (this.recalStatusList.indexOf(this.domain.currentSelectedRecord.gtStatusCode) > -1) {
                readOnly = true;
                if (this.scope) {
                    this.scope.$parent.$parent.vm.warningMessage = this.vari[0].YOU_ARE_NOT_ALLOWED_TO_EDIT_WITH_A_RECALCULATE_STATUS;
                } else {
                    this.warningMessage = this.vari[0].YOU_ARE_NOT_ALLOWED_TO_EDIT_WITH_A_RECALCULATE_STATUS;
                }
                angular.element('#warningMessGTMasterFormView').modal('show');
            }
        }
        this.domain.isGtMasterRecReadOnly = readOnly;
    }

    triggerCopy() {
        angular.element('#copyWizardFormView').modal('show');
    }

    warningClickOk() {
        this.doFocus();
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            angular.element('#' + this.focusId).focus();
            // $('#' + this.focusId).focus();
            $('#newAssetNumberInput').focus();
            this.focusId = "";
        }
    }

    validNewGtMasterRecord() {
        let warningMessage = null;
        if (this.domain.copyWizardNewRecordAssetNumber.toUpperCase() === "") {
            warningMessage = this.vari[0].EMPTY_ASSET_NUMBER_WARNING_MESSAGE;
        }
        this.domain.originalGridData.forEach(element => {
            if (element.toolNum === this.domain.copyWizardNewRecordAssetNumber.toUpperCase()) {
                warningMessage = this.vari[0].DUPLICATE;
            }
        });
        this.domain.copyWizardNewRecordList.forEach(element => {
            if (element.toolNum === this.domain.copyWizardNewRecordAssetNumber.toUpperCase()) {
                warningMessage = this.vari[0].DUPLICATE;
            }
        });
        if (warningMessage) {
            this.focusId = 'newAssetNumberInput';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            });
            return false;
        } else {
            return true;
        }
    }

    storeNewCopy() {
        if (this.validNewGtMasterRecord()) {
            let newGtMasterRecord = angular.copy(this.domain.currentSelectedRecord);
            newGtMasterRecord.toolNum = this.domain.copyWizardNewRecordAssetNumber.toUpperCase();
            newGtMasterRecord.isNew = true;
            this.domain.copyWizardNewRecordList.push(newGtMasterRecord);
            let warningMessage = this.vari[0].ASSET_HAS_BEEN_ADDED_IN_QUEUE_TO_BE_COPIED;
            warningMessage = warningMessage.replace("%1%", this.domain.copyWizardNewRecordAssetNumber.toUpperCase());
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.domain.copyWizardNewRecordAssetNumber = "";
        }
    }

    discardAllCopy() {
        let warningMessage = this.vari[0].CONFIRM_DISCARD_ASSET_RECORDS_TO_BE_COPIED;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clearAllCopy();
                    angular.element('#copyWizardFormView').modal('hide');
                }
            });
    }

    clearAllCopy() {
        this.domain.copyWizardNewRecordList = [];
        this.domain.copyWizardNewRecordAssetNumber = "";
    }

    saveAllNewCopy() {
        let params = {
            'copyWizardGtMasterRecordList': this.domain.copyWizardNewRecordList,
            'businessUnit':                 this.userData.businessUnit
        };
        let warningMessage = this.vari[0].GT_MASTER_COPY_WIZARD_END_SESSION_WARNING_MESSAGE;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.gtMasterService.saveCopyWizardGtMasterRecords(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.responseMessages && data.responseMessages.length > 0) {
                            let message = this.vari[0].COPY_STATUS + "\n";
                            data.responseMessages.forEach(response => {
                                message += "\n" + this.vari[0].TOOL_NUMBER;
                                message += ": " + response.toolNum;
                                message += "  Status: ";
                                message += response.message ? this.vari[0].FAIL : this.vari[0].PASS;
                            });
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.clearAllCopy();
                            this.$state.go("app.gtmaster.gtmastergridview", { "refreshData": true }, { "reload": "app.gtmaster.gtmastergridview" } );
                        }
                    }
                });
            }
        });
    }

    openReportModal() {
        this.processReport = {
            'reportOption':         'currentRecord',
            'showSqlQueryOnReport': false
        };
        angular.element('#GtMasterReportModal').modal('show');
    }

    downloadReport() {
        if (this.validateRequestData()) {
            let { form, allowPrint } = this.constructDownloadForm('GtMasterReport');
            if (allowPrint) {
                form.submit();
            }
            document.body.removeChild(form);
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        }
        if (this.processReport.reportOption == "currentRecord"
            && (this.objectIsEmpty(this.domain.currentSelectedRecord)
                || !this.domain.currentSelectedRecord.toolNum)) {
            isValid = false;
        }
        if (this.processReport.reportOption != "currentRecord" && this.objectIsEmpty(this.domain.originalGridData)) {
            isValid = false;
        }
        return isValid;
    }

    constructDownloadForm(reportType) {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "gt/get" + reportType;
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        let allowPrint = this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return {
            form,
            allowPrint
        };
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
        return params && params.toolNumList && params.toolNumList.length;
    }

    prepParamsForReport() {
        let params = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        if (this.processReport.reportOption == "currentRecord") {
            params.toolNumList = [];
            params.toolNumList.push(this.domain.currentSelectedRecord.toolNum);
        } else {
            params.toolNumList = this.domain.originalGridData.map(item => item.toolNum);
        }
        return params;
    }

    printLabel() {
        this.segmentScope.$broadcast('GT_MASTER_PRINT_LABELS');
    }
}

export default GTMasterController;
