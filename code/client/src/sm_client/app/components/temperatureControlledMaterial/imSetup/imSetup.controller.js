
// LINT_TAG FD365DD6649F88C6DB80072D6B1958D5637D4C13AB79D072F1915A61703A5D68
'use strict';
import ComponentController from '../../components.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class ImSetupController extends ComponentController {
    constructor(name, imSetupService, dataService, $state, imSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.imSetupService = imSetupService;
        this.domain = imSetupDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;
        this.vari = this.dataService.returnLanguage();
        this.validateUnAuthorizedAccess("TCMfrmIMSetup1010", "NOT_AUTHORIZED");
        this.domain.screenReadOnly = this.getUserAccessTypeValue('TCMfrmIMSetup1010') == 'V';
        this.domain.allAttachmentBarSettings = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', () => {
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

        if (!$state.previousState.name.includes("app.imsetup")) {
            this.domain.clear();
        }
    }

    getUserAccessTypeValue(key) {
        return this.userData.menuAccessMap[key] ? this.userData.menuAccessMap[key].accessType : "N";
    }

    getImSetupRevisionHistory() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.imSetupService.getImSetupRevisionList(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.revisionHistoryData = data.imSetupList ? data.imSetupList : [];
                this.domain.revisionHistoryData = this.domain.revisionHistoryData.map(row => {
                    row.reqToolNum = row.reqToolNum == 'F' ? false : true;
                    row.allowShelfLifeExpirationEntry = row.allowShelfLifeExpirationEntry == 'T' ? true : false;
                    row.matlAllocProjectValidate = row.matlAllocProjectValidate == 'T' ? true : false;
                    return row;
                });
            }
        });
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    prevRecord() {
        let currentRecordIndex = this.domain.currentImSetupGridResults.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentImSetupGridResults && this.domain.currentImSetupGridResults.length > 1 && currentRecordIndex > 0) {
            currentRecordIndex--;
            this.setRecord(this.domain.currentImSetupGridResults[currentRecordIndex]);
        }
    }

    nextRecord() {
        let currentRecordIndex = this.domain.currentImSetupGridResults.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentImSetupGridResults && this.domain.currentImSetupGridResults.length > 1 && currentRecordIndex < this.domain.currentImSetupGridResults.length - 1) {
            currentRecordIndex++;
            this.setRecord(this.domain.currentImSetupGridResults[currentRecordIndex]);
        }
    }

    firstRecord() {
        let currentRecordIndex = this.domain.currentImSetupGridResults.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentImSetupGridResults && this.domain.currentImSetupGridResults.length > 1) {
            currentRecordIndex = 0;
            this.setRecord(this.domain.currentImSetupGridResults[currentRecordIndex]);
        }
    }

    lastRecord() {
        let currentRecordIndex = this.domain.currentImSetupGridResults.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentImSetupGridResults && this.domain.currentImSetupGridResults.length > 1) {
            currentRecordIndex = this.domain.currentImSetupGridResults.length - 1;
            this.setRecord(this.domain.currentImSetupGridResults[currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.loadExcludedLoactionList();
        this.scope.$broadcast('IM_REVISION_HISTORY_RECORD_CHANGED');
    }

    canAdd() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && !this.domain.recordEdited;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && this.domain.recordEdited;
    }

    allowNext() {
        let currentRecordIndex = this.domain.currentImSetupGridResults.indexOf(this.domain.currentSelectedRecord);
        return !this.domain.recordEdited && this.domain.currentImSetupGridResults.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.currentImSetupGridResults.length - 1;
    }

    allowPrev() {
        let currentRecordIndex = this.domain.currentImSetupGridResults.indexOf(this.domain.currentSelectedRecord);
        return !this.domain.recordEdited && this.domain.currentImSetupGridResults.length && currentRecordIndex != -1 && currentRecordIndex;
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly || !this.domain.recordEdited;
    }

    createNewImSetup() {
        let maxRevision = this.domain.revisionHistoryData[0] ? this.domain.revisionHistoryData[0].revision : 0;
        this.domain.lastSelectedRecord = this.domain.currentSelectedRecord;
        this.domain.previousExcludedLocationGridData = this.domain.excludedLocationGridData.slice();
        if (maxRevision > 0 && this.domain.currentSelectedRecord.revision < maxRevision) {
            this.messageDialogBoxService.show(this.getVariMessage('SELECTING_A_PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMETERS_TO_MATCH_THE_SETTING_OF_THE_HIGHLIGHTED_EARLIER_REVISION_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.currentSelectedRecord.revision = maxRevision + 1;
                        this.startNewSetup();
                    }
                });
        } else if (maxRevision == 0) {
            this.domain.currentSelectedRecord = this.domain.getDefaultSetup();
            this.domain.currentSelectedRecord.commentsMtsn = 0;
            this.domain.currentSelectedRecord.commentsAttachmentGrp = 0;
            this.domain.currentSelectedRecord.revision = maxRevision + 1;
            this.startNewSetup();
        } else {
            this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
            this.domain.currentSelectedRecord.revision = maxRevision + 1;
            this.startNewSetup();
        }
    }

    startNewSetup() {
        this.domain.recordEdited = true;
        this.$state.go('app.imsetup.activation');
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.currentSelectedRecord = this.domain.lastSelectedRecord;
            this.domain.excludedLocationGridData = this.domain.previousExcludedLocationGridData.slice();
            this.domain.isAddingNewLocateCode = false;
            this.domain.recordEdited = false;
            this.domain.actualCommentsText = "";
            this.commentsTextUpdated = false;
            this.scope.$broadcast('IM_REVISION_HISTORY_RECORD_CHANGED');
        });
    }

    isNullOrEmpty(data) {
        return data == null || data == '' || data == undefined;
    }

    setFocusForAssetNumberOrStockRoomComb () {
        if (this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype)) {
            $("#gtypeTcm").focus();
        }
        if (this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom)) {
            $("#stockRoomTcm").focus();
        }
    }

    validateStockRoomTypeCombination() {
        return !((this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype) &&  !this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom)) ||
        (!this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype) &&  this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom)));
    }

    noNeedStockRoomTypeValidation() {
        return this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype) &&
                    this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom);
    }

    validateCombination() {
        return new Promise( (resolve, reject) => {
            this.validStockRoomTypeCombination = this.validateStockRoomTypeCombination();
            if (this.validStockRoomTypeCombination == false || this.noNeedStockRoomTypeValidation()) {
                resolve();
            } else {
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "gtype":        this.domain.currentSelectedRecord.gtype,
                    "stockRoom":    this.domain.currentSelectedRecord.stockRoom
                };
                this.dataService.getGTTypeList(params)
                    .then((data) => {
                        if (!data.data.gtTypeList || !data.data.gtTypeList.length) {
                            this.validStockRoomTypeCombination = false;
                            resolve();
                        } else {
                            this.dataService.listStockRoom(params)
                                .then((dataStockRoom) => {
                                    if (!dataStockRoom.data.gtStockRoomList || !dataStockRoom.data.gtStockRoomList.length) {
                                        this.validStockRoomTypeCombination = false;
                                        resolve();
                                    } else {
                                        resolve();
                                    }
                                });
                        }
                    });
            }
        });
    }

    saveChanges() {
        this.validateCombination().then( () => {
            if (!this.validStockRoomTypeCombination) {
                this.messageDialogBoxService.show(this.getVariMessage("PLS_ENTER_A_VALID_ASSET_TYPE_STOCK_ROOM_COMBINATION"),
                    this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    this.setFocusForAssetNumberOrStockRoomComb();
                });
            } else {
                saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                    let locationCodeList = this.domain.excludedLocationGridData.map(item => item.locateCode);
                    let params = {
                        "businessUnit": this.userData.businessUnit,
                        "imSetup":      {
                            ...this.domain.currentSelectedRecord,
                            "reqToolNum":                    this.domain.currentSelectedRecord.reqToolNum == true ? 'T' : 'F',
                            "allowShelfLifeExpirationEntry": this.domain.currentSelectedRecord.allowShelfLifeExpirationEntry == true ? 'T' : 'F',
                            "matlAllocProjectValidate":      this.domain.currentSelectedRecord.matlAllocProjectValidate == true ? 'T' : 'F',
                        },
                        "locateCodeList": locationCodeList
                    };
                    if (this.domain.commentsTextUpdated && this.domain.actualCommentsText != this.domain.currentSelectedRecord.commentText) {
                        params.commentText = this.domain.currentSelectedRecord.commentText;
                        params.commentsChanged = true;
                    }
                    this.imSetupService.saveImSetup(params).then(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message);
                        } else {
                            data.imSetup = {
                                ...data.imSetup,
                                "reqToolNum":                    data.imSetup.reqToolNum == 'T' ? true : false,
                                "allowShelfLifeExpirationEntry": data.imSetup.allowShelfLifeExpirationEntry == 'T' ? true : false,
                                "matlAllocProjectValidate":      data.imSetup.matlAllocProjectValidate == 'T' ? true : false,
                                "gtLocations":                   this.domain.currentSelectedRecord.gtLocations
                            };
                            this.domain.revisionHistoryData.unshift(data.imSetup);
                            this.domain.currentSelectedRecord = data.imSetup;
                            this.domain.recordEdited = false;
                            this.domain.commentsTextUpdated = false;
                            let excludedLocationCodeList = data.locateCodeList.map(item => {
                                return { "locateCode": item };
                            });
                            this.domain.excludedLocationGridData = excludedLocationCodeList ? excludedLocationCodeList : [];
                            this.scope.$broadcast('IM_REVISION_HISTORY_RECORD_CHANGED');
                        }
                    });
                });
            }
        });
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            if (this.name != 'imSetup') {
                this.showWarningMessage('SAVE_DATA_WARNING');
            }
            return true;
        }
        return false;
    }

    cleanup(eventType, event) {
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if ((super.getGoingToState() != 'app.imsetup.activation' && super.getGoingToState() != 'app.imsetup.comments'  &&  super.getGoingToState() != 'app.imsetup.validation') && this.checkNavigationValidity()) {
                    event.preventDefault();
                }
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
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openStockRoomFind() {
        if (!this.domain.screenReadOnly) {
            angular.element('#stockRoomFindFormQuery').modal('show');
            openStockRoomFindForm(this);
        }
    }

    stockRoomFindFormGridClickOK(rows) {
        angular.element('#stockRoomFindFormQuery').modal('hide');
        if (rows.length > 0) {
            this.getGtLocationsList();
            this.domain.currentSelectedRecord.stockRoom = rows[0].stockRoom;
        }
    }

    openAssetTypeFindForm() {
        if (!this.domain.screenReadOnly) {
            angular.element( '#toolTypeFindFormQuery' ).modal( 'show' );
            openToolTypeFindForm(this);
        }
    }

    toolTypeFindFormGridClickOK(row) {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'hide' );
        if (row.length > 0) {
            if (!this.screenIsViewOnly) {
                this.domain.currentSelectedRecord.gtype = row[0].gtype;
                this.getGtLocationsList();
            }
        }
    }

    getGtLocationsList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "status":       "A",
            "stockRoom":    this.domain.currentSelectedRecord.stockRoom,
            "gtype":        this.domain.currentSelectedRecord.gtype
        };
        this.dataService.listStockRoomLocation(params, true).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessGTMasterIdentification').modal('show');
            } else {
                this.domain.currentSelectedRecord.gtLocations = data.data.gtLocationList;
                this.domain.currentSelectedRecord.gtLocations.unshift({});
            }
        });
    }

    loadExcludedLoactionList() {
        let params = {
            "revision":     this.domain.currentSelectedRecord.revision,
            "businessUnit": this.userData.businessUnit,
        };
        this.dataService.getExcludedLocationCodeList(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                let excludedLocationCodeList = data.data.locateCodeList.map(item => {
                    return { "locateCode": item };
                });
                this.domain.excludedLocationGridData = excludedLocationCodeList ? excludedLocationCodeList : [];
            }
        });
    }
}

export default ImSetupController;
