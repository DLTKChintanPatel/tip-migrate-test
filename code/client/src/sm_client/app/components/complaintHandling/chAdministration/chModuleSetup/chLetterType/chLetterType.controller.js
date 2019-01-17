// LINT_TAG 6792745F7919244A330F2B1A773CE2AA43C72902CAD472038D4250012FCF8941
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class ChLetterTypeController extends ComponentController {
    constructor(name, chLetterTypeService, dataService, $state, chLetterTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = chLetterTypeDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.chLetterTypeService = chLetterTypeService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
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

        if (!this.$state.previousState.name.includes("app.chlettertype")) {
            this.domain.clear();
        }

        this.domain.screenReadOnly = true;
        if (this.userData.menuAccessMap["CHfrmChStandardLetter506"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }

        this.checkBoxes = [
            'showAddress',
            'showReportedBy',
            'showCustomerName',
            'showSalutation',
            'showIncident',
            'showIntroduction',
            'showComplimentaryClose',
            'showAuthor',
            'showAuthorTitle',
            'showSignature',
            'showInvestigationSummary',
            'showClosing',
        ];
        $scope.$on('CH_LETTER_TYPE_RECORD_CHANGED', function (event, arg) {});

        $scope.$on('CANCEL_CH_LETTER_TYPE_CHANGES', function () {});

        $scope.$on('CREATE_CH_LETTER_TYPE_RECORD', function (event, arg) {});
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentChLetterTypeGridResults && this.domain.currentChLetterTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentChLetterTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentChLetterTypeGridResults && this.domain.currentChLetterTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentChLetterTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentChLetterTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentChLetterTypeGridResults && this.domain.currentChLetterTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentChLetterTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentChLetterTypeGridResults && this.domain.currentChLetterTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentChLetterTypeGridResults.length - 1;
            this.setRecord(this.domain.currentChLetterTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.modifiedRecord = angular.copy(record);
        this.domain.loadIntroductionMemo = true;
        this.domain.loadClosingMemo = true;
        this.segmentScope.$broadcast('CH_LETTER_TYPE_RECORD_CHANGED');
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
        return !this.domain.recordEdited && this.domain.currentChLetterTypeGridResults.length && this.domain.currentRecordIndex != this.domain.currentChLetterTypeGridResults.length - 1;
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.currentChLetterTypeGridResults.length && this.domain.currentRecordIndex;
    }


    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    deleteSelectedRecord() {
        let params = {
            chLetterType: {
                ...this.domain.currentSelectedRecord,
            },
            isNew: false,
            isDeleting: true,
            businessUnit: this.userData.businessUnit,
        };
        params.chLetterType = this.convertBooleanToString(params.chLetterType);
        this.chLetterTypeService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentChLetterTypeGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentChLetterTypeGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
            this.domain.modifiedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentChLetterTypeGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentChLetterTypeGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentChLetterTypeGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_CH_LETTER_TYPE_RECORD');
    }

    createNewChLetterType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.modifiedIntroductionText = "";
        this.domain.modifiedClosingText = "";
        this.$state.go('app.chlettertype.chlettertypegeneral');
        this.domain.modifiedRecord = this.defaultValues();
    }

    cancelChanges() {
        this.timeout(() => {
            this.clearDomainFlags();
        }, 0);
        this.segmentScope.$broadcast('CANCEL_CH_LETTER_TYPE_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.modifiedRecord = angular.copy(this.domain.currentSelectedRecord);
        this.domain.modifiedIntroductionText = this.domain.originalIntroductionText;
        this.domain.modifiedClosingText = this.domain.originalClosingText;
    }

    saveChanges() {
        if(this.validationCheck()){
            return;
        }
        let params = {
            chLetterType: this.convertBooleanToString({...this.domain.modifiedRecord}),
            isNew: this.domain.newRecord ? true : false,
            isDeleting: false,
            businessUnit: this.userData.businessUnit
        };

        if (this.domain.newRecord) {
            if (this.domain.modifiedIntroductionText && this.domain.modifiedIntroductionText != '') {
                params.introductionText = this.domain.modifiedIntroductionText;
                params.introductionUpdated = true;
            }
            if (this.domain.modifiedClosingText && this.domain.modifiedClosingText != '') {
                params.closingText = this.domain.modifiedClosingText;
                params.closingUpdated = true;
            }
        } else {
            if (this.domain.loadIntroductionMemo == false && this.domain.modifiedIntroductionText != this.domain.originalIntroductionText) {
                params.introductionText = this.domain.modifiedIntroductionText;
                params.introductionUpdated = true;
            }
            if (this.domain.loadClosingMemo == false && this.domain.modifiedClosingText != this.domain.originalClosingText) {
                params.closingText = this.domain.modifiedClosingText;
                params.closingUpdated = true;
            }
        }

        this.chLetterTypeService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.chLetterType = this.convertStringToBoolean(data.chLetterType);
                if (!params.isNew) {
                    let chLetterType = angular.copy(data.chLetterType);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = chLetterType;
                    }
                    if (angular.equals(this.domain.currentChLetterTypeGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentChLetterTypeGridResults[this.domain.currentRecordIndex] = chLetterType;
                    }
                    this.domain.currentSelectedRecord = chLetterType;
                    this.domain.modifiedRecord = data.chLetterType;
                } else {
                    this.domain.modifiedRecord = angular.copy(data.chLetterType);
                    this.domain.originalGridData.push(data.chLetterType);
                    this.domain.currentChLetterTypeGridResults.push(data.chLetterType);
                    this.domain.currentRecordIndex = this.domain.currentChLetterTypeGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentChLetterTypeGridResults[this.domain.currentRecordIndex];
                }
                this.timeout(() => {
                    this.clearDomainFlags();
                    this.domain.loadIntroductionMemo = true;
                    this.domain.loadClosingMemo = true;
                    this.segmentScope.$broadcast('CH_LETTER_TYPE_RECORD_CHANGED');
                }, 0);
            }
        })
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            if (this.name != 'chLetterType') {
                this.openSaveCancelWarningModal();
            }
            return true;
        }
        return false;
    }

    convertBooleanToString(data) {
        this.checkBoxes.forEach(checkBox => {
            data[checkBox] = data[checkBox] ? 'T' : 'F';
        });
        return data;
    }

    convertStringToBoolean(data) {
        this.checkBoxes.forEach(checkBox => {
            data[checkBox] = data[checkBox] == 'T' ? true : false;
        });
        return data;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (this.domain.newRecord == false &&
                (this.objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    validationCheck(){
        if (!this.domain.modifiedRecord.chLetterType || this.domain.modifiedRecord.chLetterType == '') {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_STANDARD_LETTER_TYPE_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        if (this.domain.modifiedRecord.chLetterTypeOrder === undefined || this.domain.modifiedRecord.chLetterTypeOrder === '' || this.domain.modifiedRecord.chLetterTypeOrder === null) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_STANDARD_LETTER_TYPE_ORDER_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    loadMemoText(mtsn, modifiedName, originalName, chLetterType) {
        this.getMemoText(mtsn).then(res => {
            if (this.domain.modifiedRecord.chLetterType == chLetterType){
                this.timeout(() => {
                    this.domain[modifiedName] = res;
                    this.domain[originalName] = res;
                }, 0);
            }
        }).catch(err => {
            this.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.domain.currentSelectedRecord) {
                let chMemoTextRequestDTO = {
                    "moduleType": "CH",
                    "rStatus": "A",
                    "mtsn": mtsn,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                if (chMemoTextRequestDTO.mtsn != null && chMemoTextRequestDTO.mtsn != 0) {
                    this.chLetterTypeService.getMemoText(chMemoTextRequestDTO).then(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    defaultValues() {
        let newLetterType =  {
            dfltLinesHeader: 0,
            dfltLinesFooter: 0,
            businessUnit: this.userData.businessUnit
        };
        return this.convertStringToBoolean(newLetterType);
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if ((super.getGoingToState() == 'app.chlettertype.chlettertypelist' || !super.getGoingToState().includes('app.chlettertype')) && this.checkNavigationValidity()) {
                    event.preventDefault();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

}

export default ChLetterTypeController;
