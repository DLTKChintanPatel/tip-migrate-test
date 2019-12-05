// LINT_TAG 2DFC7B497467CEE6563643445C9DEB7781B81E82C347C30EF71500BF55728333
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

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
                    if ( data.data.message == "DUPLICATE_STANDARD_DISPOSITION_DESCRIPTION" ) {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].DUPLICATE_STANDARD_DISPOSITION_DESCRIPTION);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.data.dispositionRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.dispositionRecord );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.data.dispositionRecord;
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            } );
    }

    cancelData() {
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
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment() {
        let params = {
            "isNew":             false,
            "dispositionRecord": this.domain.currentSelectedRecord,
            "businessUnit":      this.userData.businessUnit
        };
        params.dispositionRecord.RStatus = "A";

        this.dataService.saveUpdateStandardDisposition( params )
            .then( data => {
                $log.info( 'saveUpdateStandardDisposition: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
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
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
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
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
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
