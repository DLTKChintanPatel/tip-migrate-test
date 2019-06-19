// LINT_TAG A096F567B0015A2725B0D6B5089382B15254FEFEC1799B703815EBB1C4466F2E
'use strict';
import $log from 'hlog';
import AllocationStatusController from '../allocationStatus.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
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
            "revisedBy":    this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        if (this.domain.newRecord) {
            this.changeRecordTo(this.newAllocationStatusRecord);
        } else {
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
        } else if (!this.record.desc) {
            let warningMessage = this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if ( this.validationCheck() ) {
            return;
        }
        let params = {
            ...this.record,
            "rStatus": this.domain.newRecord ? 'A' : this.record.rStatus
        };
        delete params.revisedAt;
        delete params.revisedBy;

        params.preventMaterialUsage = params.preventMaterialUsage ? 'T' : 'F';
        params.defaultForNewAlloc = params.defaultForNewAlloc ? 'T' : 'F';

        this.allocationStatusFormViewService.saveOrUpdateAllocationStatus(params).then(data => {
            let self = this;
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0].DUPLICATE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.data) {
                let allocationStatusRecord = data.data;

                allocationStatusRecord.preventMaterialUsage = (allocationStatusRecord.preventMaterialUsage == 'T') ? true : false;
                allocationStatusRecord.defaultForNewAlloc = (allocationStatusRecord.defaultForNewAlloc == 'T') ? true : false;

                allocationStatusRecord.revisedAt = self.dateToFrmtDateDetailed(new Date(allocationStatusRecord.revisedAt));

                let index = self.domain.originalGridData.findIndex(item => item.id == allocationStatusRecord.id);
                if (index != -1) {
                    self.domain.originalGridData[index] = allocationStatusRecord;
                } else {
                    self.domain.originalGridData.push(allocationStatusRecord);
                }

                index = self.domain.currentAllocationStatusGridResults.findIndex(item => item.allocStatus == allocationStatusRecord.allocStatus);
                if (index != -1) {
                    self.domain.currentAllocationStatusGridResults[index] = allocationStatusRecord;
                } else {
                    self.domain.currentAllocationStatusGridResults.push(allocationStatusRecord);
                }
                self.domain.currentSelectedRecord = allocationStatusRecord;
                self.changeRecordTo(allocationStatusRecord);
                this.clearDomainFlags();
            }
        });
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
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default AllocationStatusFormViewController;
