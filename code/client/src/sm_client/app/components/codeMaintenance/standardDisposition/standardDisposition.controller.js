// LINT_TAG 2DD2717116749F95CBE02D154E06FB9829CAB3822D6207E5D2051B0DDA737B62
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class StandardDispositionController extends CodeMaintenanceController {
    constructor(standarddispositionservice, dataService, $state, standarddispositiondomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('standardDisposition', dataService, standarddispositiondomain, $state, $stateParams, $q, $scope);
        this.domain = standarddispositiondomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.standardDispositionService = standarddispositionservice;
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
                "isNew":             this.domain.newRecord,
                "dispositionRecord": record,
                "memoText":          this.removeHeadAndBodyTagsFromHTML(memoText),
                "textUpdated":       textUpdated,
                "businessUnit":      this.userData.businessUnit
            };

            this.dataService.saveUpdateStandardDisposition( params )
                .then( data => {
                    $log.info( 'saveUpdateStandardDisposition: ', data );
                    if ( data.data.message ) {
                        if ( data.data.message == "DUPLICATE_RECORD_IN_SAME_BU" || data.data.message == "DUPLICATE_RECORD_IN_OTHER_BU" ) {
                            let warningMessage = this.vari[0][data.data.message];
                            warningMessage = warningMessage.replace("%1%", this.vari[0].STANDARD_DISPOSITION);
                            this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                            angular.element('#warningMess').modal('show');
                        } else {
                            this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                            angular.element('#warningMess').modal('show');
                        }
                    } else {
                        this.domain.currentSelectedRecord = data.data.dispositionRecord;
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
            this.domain.currentStandardDispositionGridResults.push(this.domain.currentSelectedRecord);
            this.domain.currentRecordIndex = ( this.domain.currentStandardDispositionGridResults.length - 1 );
        } else {
            let index = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'gstandardDispPk');
            if (index >= 0) {
                this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
            }

            this.domain.currentRecordIndex = this.findIndexFromList(this.domain.currentStandardDispositionGridResults, this.domain.currentSelectedRecord, 'gstandardDispPk');
            if (this.domain.currentRecordIndex >= 0) {
                this.domain.currentStandardDispositionGridResults[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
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
            "isNew":             false,
            "dispositionRecord": this.domain.currentSelectedRecord,
            "businessUnit":      this.userData.businessUnit
        };
        params.dispositionRecord.RStatus = "I";

        this.dataService.saveUpdateStandardDisposition( params )
            .then( data => {
                $log.info( 'saveUpdateStandardDisposition: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                    if (this.domain.currentStandardDispositionGridResults.length > 0) {
                        this.setRecord(this.domain.currentStandardDispositionGridResults[this.domain.currentRecordIndex]);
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
        this.domain.currentStandardDispositionGridResults.splice(this.domain.currentRecordIndex, 1);
        let deleteIndex = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'gstandardDispPk');
        if (deleteIndex >= 0) {
            this.domain.originalGridData.splice(deleteIndex, 1);
            if (this.domain.currentStandardDispositionGridResults.length == 0) {
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = null;
            } else if (this.domain.currentRecordIndex == this.domain.currentStandardDispositionGridResults.length) {
                this.domain.currentRecordIndex--;
            }
        }
    }

    reactivateSegment() {
        let params = {
            "isNew":             false,
            "dispositionRecord": lodash.cloneDeep(this.domain.currentSelectedRecord),
            "businessUnit":      this.userData.businessUnit,
            "isReactivating":    true
        };
        params.dispositionRecord.RStatus = "A";

        this.dataService.saveUpdateStandardDisposition( params )
            .then( data => {
                $log.info( 'saveUpdateStandardDisposition: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].STANDARD_DISPOSITION);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                    if (this.domain.currentStandardDispositionGridResults.length > 0) {
                        this.setRecord(this.domain.currentStandardDispositionGridResults[this.domain.currentRecordIndex]);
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
        if (this.domain.currentStandardDispositionGridResults && this.domain.currentStandardDispositionGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentStandardDispositionGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentStandardDispositionGridResults && this.domain.currentStandardDispositionGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentStandardDispositionGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentStandardDispositionGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentStandardDispositionGridResults && this.domain.currentStandardDispositionGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentStandardDispositionGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentStandardDispositionGridResults && this.domain.currentStandardDispositionGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentStandardDispositionGridResults.length - 1;
            this.setRecord(this.domain.currentStandardDispositionGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentStandardDispositionGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentStandardDispositionGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentStandardDispositionGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.standarddisposition.standarddispositionlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.standarddisposition.standarddispositionquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.standarddisposition.standarddispositionformview');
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].STANDARD_DISPOSITION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default StandardDispositionController;
