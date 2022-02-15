// LINT_TAG FB402490673C9D5067C844E752ACD109D83E2D9944D36A4D4D9B401DB54B4579
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import CodeMaintenanceController from '../codeMaintenance.controller';
import lodash from "npm:lodash@4.17.21";

class ChangeDispositionController extends ComponentController {
    constructor(name, changeDispositionService, dataService, $state, changeDispositionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, changeDispositionDomain);
        this.domain = changeDispositionDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.changeDispositionService = changeDispositionService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("CMfrmChangeDisposition1133", "NOT_AUTHORIZED");
        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("ChangeClassificationController tip:logout");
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

    saveData(record) {
        let params = {
            "isNew":                   this.domain.newRecord,
            "changeDispositionRecord": record,
            "businessUnit":            this.userData.businessUnit
        };

        this.changeDispositionService.saveUpdateChangeDisposition( params )
            .then( data => {
                $log.info( 'saveUpdateChangeDisposition: ', data );
                if (data.message == "DUPLICATE_RECORD_IN_SAME_BU" || data.message == "DUPLICATE_RECORD_IN_OTHER_BU") {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CHANGE_DISPOSITION);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.doFocus("Change_Disposition");
                        });
                } else if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let changeDispositionRecord = data.changeDispositionRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(changeDispositionRecord);
                        this.domain.gridDataResults.push(changeDispositionRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, changeDispositionRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = changeDispositionRecord;
                    }
                    this.domain.currentSelectedRecord = changeDispositionRecord;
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

    createNewRecord() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteReactivateSegment(false);
                }
            });
    }

    triggerReactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CHANGE_DISPOSITION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteReactivateSegment(true);
                }
            });
    }

    deleteReactivateSegment(isReactive) {
        let params = {
            "isNew":                   false,
            "changeDispositionRecord": lodash.cloneDeep(this.domain.currentSelectedRecord),
            "businessUnit":            this.userData.businessUnit
        };
        if (isReactive) {
            params.changeDispositionRecord.RStatus = "A";
            params.isReactivating = true;
        } else {
            params.changeDispositionRecord.RStatus = "I";
        }

        this.changeDispositionService.saveUpdateChangeDisposition( params )
            .then( data => {
                $log.info( 'saveUpdateChangeDisposition: ', data );
                if ( data.message ) {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CHANGE_DISPOSITION);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.segmentScope.$broadcast('DELETE_DATA');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToQueryTab();
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.changedisposition.changedispositionlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.changedisposition.changedispositionquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.changedisposition.changedispositionformview');
    }

    setFocus(id) {
        this.$timeout(() => {
            $('#' + id).focus();
        }, 300);
    }
}

export default ChangeDispositionController;
