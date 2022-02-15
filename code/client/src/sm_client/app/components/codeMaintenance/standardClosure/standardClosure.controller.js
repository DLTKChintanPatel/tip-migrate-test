// LINT_TAG 8D276F99E5E5C248C16FBE346B2DDF732716B139B50692073D0D8758C8418CED
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from "npm:lodash@4.17.21";

class StandardClosureController extends CodeMaintenanceController {
    constructor(standardclosureservice, dataService, $state, standardclosuredomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('standardClosure', dataService, standardclosuredomain, $state, $stateParams, $q, $scope);
        this.domain = standardclosuredomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.standardClosureService = standardclosureservice;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record, memoText, textUpdated) {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let params = {
                "isNew":         this.domain.newRecord,
                "closureRecord": record,
                "memoText":      this.removeHeadAndBodyTagsFromHTML(memoText),
                "textUpdated":   textUpdated,
                "businessUnit":  this.userData.businessUnit
            };

            this.dataService.saveUpdateStandardClosure( params )
                .then( data => {
                    $log.info( 'saveUpdateStandardClosure: ', data );
                    if ( data.data.message ) {
                        if ( data.data.message == "DUPLICATE_RECORD_IN_SAME_BU" || data.data.message == "DUPLICATE_RECORD_IN_OTHER_BU" ) {
                            let message = data.data.message;
                            this.warningMessage = this.getVariMessage(message);
                            this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STANDARD_CLOSURE);
                            this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                            angular.element('#warningMess').modal('show');
                        } else {
                            this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                            angular.element('#warningMess').modal('show');
                        }
                    } else {
                        this.domain.currentSelectedRecord = data.data.closureRecord;
                        this.addOrUpdateToGridList();
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                    }
                } );
        });
    }

    addOrUpdateToGridList() {
        if ( this.domain.newRecord ) {
            this.domain.originalGridData.push(this.domain.currentSelectedRecord);
            this.domain.currentStandardClosureGridResults.push(this.domain.currentSelectedRecord);
            this.domain.currentRecordIndex = ( this.domain.currentStandardClosureGridResults.length - 1 );
        } else {
            let index = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'gstandardClosurePk');
            if (index >= 0) {
                this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
            }

            this.domain.currentRecordIndex = this.findIndexFromList(this.domain.currentStandardClosureGridResults, this.domain.currentSelectedRecord, 'gstandardClosurePk');
            if (this.domain.currentRecordIndex >= 0) {
                this.domain.currentStandardClosureGridResults[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
            }
        }
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.newRecord) {
                if (this.domain.currentSelectedRecord) {
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('CANCEL_DATA');
                } else {
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
            } else {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            }
        });
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "isNew":         false,
            "closureRecord": this.domain.currentSelectedRecord,
            "businessUnit":  this.userData.businessUnit
        };
        params.closureRecord.RStatus = "I";

        this.dataService.saveUpdateStandardClosure( params )
            .then( data => {
                $log.info( 'saveUpdateStandardClosure: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                    if (this.domain.currentStandardClosureGridResults.length > 0) {
                        this.setRecord(this.domain.currentStandardClosureGridResults[this.domain.currentRecordIndex]);
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    removeFromGrid() {
        this.domain.currentStandardClosureGridResults.splice(this.domain.currentRecordIndex, 1);
        let deleteIndex = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'gstandardClosurePk');
        if (deleteIndex >= 0) {
            this.domain.originalGridData.splice(deleteIndex, 1);
            if (this.domain.currentStandardClosureGridResults.length == 0) {
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = null;
            } else if (this.domain.currentRecordIndex == this.domain.currentStandardClosureGridResults.length) {
                this.domain.currentRecordIndex--;
            }
        }
    }

    reactivateSegment() {
        let params = {
            "isNew":          false,
            "closureRecord":  lodash.cloneDeep(this.domain.currentSelectedRecord),
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": true
        };
        params.closureRecord.RStatus = "A";

        this.dataService.saveUpdateStandardClosure( params )
            .then( data => {
                $log.info( 'saveUpdateStandardClosure: ', data );
                if ( data.data.message ) {
                    let message = data.data.message;
                    this.warningMessage = this.getVariMessage(message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STANDARD_CLOSURE);
                    this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                    if (this.domain.currentStandardClosureGridResults.length > 0) {
                        this.setRecord(this.domain.currentStandardClosureGridResults[this.domain.currentRecordIndex]);
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    prevRecord() {
        if (this.domain.currentStandardClosureGridResults && this.domain.currentStandardClosureGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentStandardClosureGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentStandardClosureGridResults && this.domain.currentStandardClosureGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentStandardClosureGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentStandardClosureGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentStandardClosureGridResults && this.domain.currentStandardClosureGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentStandardClosureGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentStandardClosureGridResults && this.domain.currentStandardClosureGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentStandardClosureGridResults.length - 1;
            this.setRecord(this.domain.currentStandardClosureGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentStandardClosureGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentStandardClosureGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentStandardClosureGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.standardclosure.standardclosurelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.standardclosure.standardclosurequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.standardclosure.standardclosureformview');
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        if (memoText) {
            let htmlText = memoText;
            $log.info( 'Original text :' + htmlText );
            let wrapped = $( "<div>" + htmlText + "</div>" );
            wrapped.find( "meta" ).remove();
            wrapped.find( "title" ).remove();
            memoText = wrapped.html();
            $log.info( 'Modified text with Head and Body removed :' + memoText );
            return memoText;
        } else {
            return memoText;
        }
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].STANDARD_CLOSURE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default StandardClosureController;
