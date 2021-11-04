// LINT_TAG E8BC05B649FB8A8825D58C41FB0084197BCB26022891E3D8FFECFE50D27028A1
'use strict';
import $log from 'hlog';
import AllocationStatusController from '../allocationStatus.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class AllocationStatusFormViewController extends AllocationStatusController {
    constructor(allocationStatusFormViewService, dataService, $state, allocationStatusDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("allocationStatusFormView", allocationStatusFormViewService, dataService, $state, $timeout, allocationStatusDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.allocationStatusFormViewService = allocationStatusFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        this.allocationStatusGridContainer = this.enums.ALLOCATION_STATUS_GRID_CONTAINER;
        this.allocationStatusGridGenericName = this.enums.ALLOCATION_STATUS_GRID_GENERIC_NAME;
        let self = this;
        this.allocationStatusGridData = [];

        this.newAllocationStatusRecord = {
            "revisedBy":       this.userData.loginId,
            "businessUnit":    this.userData.businessUnit,
            "transactionType": 'P'
        };

        if (this.domain.newRecord) {
            this.changeRecordTo(this.newAllocationStatusRecord);
        } else {
            if (!this.domain.currentSelectedRecord) {
                this.domain.currentSelectedRecord = {};
            }
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('ALLOCATION_STATUS_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_ALLOCATION_STATUS_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_ALLOCATION_STATUS_RECORD', function (event, arg) {
            self.changeRecordTo(self.newAllocationStatusRecord);
        } );

        $scope.$on('DELETE_ALLOCATION_STATUS_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );

        $scope.$on('SAVE_ALLOCATION_STATUS_CHANGES', (event) => {
            self.saveData();
        });
    }

    changeRecordTo(record) {
        this.isDifferentBusinessUnit = (record.businessUnit != this.userData.businessUnit) ? true : false;
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    validationCheck() {
        if ( !this.record.allocStatus ) {
            let warningMessage = this.vari[0].ENTER_ALLOCATION_STATUS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        } else if (!this.record.description) {
            let warningMessage = this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData(reactiveWhenDuplicate = false) {
        if ( this.validationCheck() ) {
            return;
        }
        let params = {
            ...this.record,
            "active":                this.domain.newRecord ? 'A' : this.domain.currentSelectedRecord.active,
            "reactiveWhenDuplicate": reactiveWhenDuplicate ? 'T' : 'F'
        };
        delete params.authoredAt;
        delete params.revisedAt;
        params.preventMaterialUsage = params.preventMaterialUsage ? 'T' : 'F';
        params.defaultForNewAlloc = params.defaultForNewAlloc ? 'T' : 'F';

        this.allocationStatusFormViewService.saveOrUpdateAllocationStatus(params).then(data => {
            let self = this;
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                if (data.message == 'REACTIVATE_CONFIRMATION_MESSAGE') {
                    warningMessage = warningMessage.replace('%1%', this.getVariMessage('ALLOCATION_STATUS'));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveData(true);
                        }
                    });
                } else {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else if (data.tcmAllocationStatusList) {
                let changedStatusRecordList = data.tcmAllocationStatusList;
                changedStatusRecordList.forEach(changedRecord => {
                    this.prepareRecordForUI(changedRecord);

                    let index = self.domain.originalGridData.findIndex(item => item.tcmAllocStatPk == changedRecord.tcmAllocStatPk);
                    if (index != -1) {
                        self.domain.originalGridData[index] = changedRecord;
                        if (this.record.tcmAllocStatPk == changedRecord.tcmAllocStatPk) {
                            self.domain.currentSelectedRecord = changedRecord;
                            self.changeRecordTo(changedRecord);
                        }
                    } else {
                        self.domain.originalGridData.push(changedRecord);
                        self.domain.currentSelectedRecord = changedRecord;
                        self.changeRecordTo(changedRecord);
                    }
                });
                this.clearDomainFlags();
                this.domain.setBrowseModeBtnState();
            } else if (data.tcmAllocationStatus) {
                self.prepareRecordForUI(data.tcmAllocationStatus);

                self.domain.originalGridData.push(data.tcmAllocationStatus);
                self.domain.currentRecordIndex = self.domain.originalGridData.length - 1;
                self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.currentRecordIndex];

                self.clearDomainFlags();
                self.domain.setBrowseModeBtnState();
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });
    }

    prepareRecordForUI(record) {
        record.preventMaterialUsage = (record.preventMaterialUsage == 'T') ? true : false;
        record.defaultForNewAlloc = (record.defaultForNewAllocation == 'T') ? true : false;
        record.revisedAt = this.dateToFrmtDateDetailed(new Date(record.authoredAt));
        record.revisedBy = record.author;
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.codemaintenance.allocationstatus.allocationstatusformview") {
            return false;
        }
        return true;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited && this.checkGoingToStateToSaveModifiedData()) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default AllocationStatusFormViewController;
