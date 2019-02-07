// LINT_TAG A561BB94B4489E052A9CD769E97CE808D4FD58536436261E2324170ECD00B2B8
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class ChTypeController extends ComponentController {
    constructor(name, chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = chTypeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.chTypeService = chTypeService;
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

        if(!this.$state.previousState.name.includes("app.chtype")){
            this.domain.clear();
        }

        if(this.userData.menuAccessMap.CHfrmChType506 && this.userData.menuAccessMap.CHfrmChType506.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            if(!this.domain.showHistory) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
            this.domain.savedIsScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
            this.domain.savedIsScreenReadOnly = true;
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        if(this.userData.menuAccessMap.CHfrmChType506 && this.userData.menuAccessMap.CHfrmChType506.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            if(!this.domain.showHistory) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
            this.domain.savedIsScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
            this.domain.savedIsScreenReadOnly = true;
        }
        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
        this.Scope.$broadcast('CH_TYPE_RECORD_CHANGED');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    disableNext() {
        return this.domain.recordEdited || this.domain.relationDataEdited || !this.domain.chTypeGridData.length || this.domain.currentRecordIndex == this.domain.chTypeGridData.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || this.domain.relationDataEdited || !this.domain.chTypeGridData.length || !this.domain.currentRecordIndex;
    }

    disableAdd() {
        return this.domain.recordEdited || this.domain.relationDataEdited || !(this.userData.menuAccessMap.CAfrmCaType416 && this.userData.menuAccessMap.CAfrmCaType416.accessType == 'E') || this.domain.showHistory;
    }

    disableDelete() {
        return this.domain.recordEdited || this.domain.relationDataEdited || this.domain.isScreenReadOnly || this.domain.showHistory;
    }

    disableSaveOrCancel() {
        return !this.domain.recordEdited || this.domain.isScreenReadOnly || this.domain.showHistory;
    }

    prevRecord() {
        if (this.domain.chTypeGridResults && this.domain.chTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.chTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.chTypeGridResults && this.domain.chTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.chTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.chTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.chTypeGridResults && this.domain.chTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.chTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.chTypeGridResults && this.domain.chTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.chTypeGridResults.length - 1;
            this.setRecord(this.domain.chTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    createNewChType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewCHType();
        this.$state.go('app.chtype.activation');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            type: this.domain.currentSelectedRecord.type,
            businessUnit: this.userData.businessUnit
        }
        this.chTypeService.deleteChTypeRecord(params).then(data => {
            if(data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        })
    }

    removeFromGrid() {
        if(this.domain.chTypeGridData.length > 0) {
            let index = this.domain.chTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if(index != -1) {
                this.domain.chTypeGridData.splice(index, 1);
                index = this.domain.chTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.chTypeGridOriginalData.splice(index, 1);
                index = this.domain.chTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.chTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if(this.domain.chTypeGridResults.length > 0) {
                    if(this.domain.chTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.chTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveChanges() {
        this.domain.convertDataForServer(this.domain.currentSelectedRecord);
        let params = {
            chType: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit,
            memoTextEdited: this.domain.memoTextEdited,
            isNew: this.domain.newRecord
        }
        if(params.chType.chType && params.chType.chType != '') {
            this.chTypeService.saveUpdateChType(params).then(data => {
                if(data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecordOriginalData = data.chType;
                    this.domain.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    this.domain.updateChTypeGridData();
                    this.domain.clearFlags();
                    this.scope.$broadcast("CH_TYPE_RECORD_CHANGED");
                }
            })
        } else {
            this.messageDialogBoxService.show("Enter CH Type", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.domain.clearFlags();
        this.scope.$broadcast('CANCEL_CH_TYPE_CHANGES');
    }

    getNewCHType() {
        return {
            businessUnit: this.userData.businessUnit,
        }
    }

    toggleHistory () {
        if(!this.domain.showHistory) {
            if(this.domain.currentSelectedRecord) {
                let params = {
                    type: this.domain.currentSelectedRecord.type,
                    businessUnit: this.domain.currentSelectedRecord.businessUnit
                };
                this.chTypeService.getChTypeHistList(params).then(data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedChTypeGridOriginalData = this.domain.chTypeGridOriginalData;
                        this.domain.savedChTypeGridData = this.domain.chTypeGridData;
                        this.domain.savedChTypeGridResults = this.domain.chTypeGridResults;
                        this.domain.savedChTypeFilterValue = this.domain.chTypeFilterValue;
                        this.domain.savedIsScreenReadOnly = this.domain.isScreenReadOnly;
                        let dateModifiedData = data.chTypeHistList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.chTypeGridOriginalData = dateModifiedData;
                        this.domain.chTypeGridData = angular.copy(dateModifiedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.chTypeGridData[0];
                        this.domain.chTypeGridResults = angular.copy(this.domain.chTypeGridData);
                        this.domain.chTypeFilterValue = "";
                        this.domain.isScreenReadOnly = true;
                        this.Scope.$broadcast('CH_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.chTypeGridOriginalData = this.domain.savedChTypeGridOriginalData;
            this.domain.chTypeGridData = this.domain.savedChTypeGridData;
            this.domain.chTypeGridResults = this.domain.savedChTypeGridResults;
            this.domain.chTypeFilterValue = this.domain.savedChTypeFilterValue;
            this.domain.isScreenReadOnly = this.savedIsScreenReadOnly;
            this.Scope.$broadcast('CH_SHOW_HISTORY_CHANGED');
        }
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        //TODO
        let relationTabList = ['chTypeRelApprovalGroup'];
        //TODO
        let chTypeTabListWithoutListAndUiConfigTab = ['activation', 'chTypeComments', 'codeUsage', 'escalation', 'integration', 'validation', 'voidRevisionReassignment'];
        if(relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if(chTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            //TODO
            let allowedState = ['app.chtype.activation', 'app.chtype.integration', 'app.chtype.codeusage', 'app.chtype.escalation', 'app.chtype.validation', 'app.chtype.voidrevisionreassignment', 'app.chtype.chtypecomments'];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default ChTypeController;