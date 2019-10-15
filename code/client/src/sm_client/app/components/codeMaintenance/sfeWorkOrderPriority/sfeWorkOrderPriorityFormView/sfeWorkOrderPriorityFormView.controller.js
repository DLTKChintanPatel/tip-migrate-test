// LINT_TAG 4BDC3C07410596F91DD58C89E0929BA7730EBBEBDF266EE0827E5861F4E8DFB
'use strict';

import $log from 'hlog';
import SfeWorkOrderPriorityController from '../sfeWorkOrderPriority.controller';

class SfeWorkOrderPriorityFormViewController extends SfeWorkOrderPriorityController {
    constructor(sfeWorkOrderPriorityFormViewService, dataService, $state, sfeWorkOrderPriorityDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("sfeWorkOrderPriorityFormView", sfeWorkOrderPriorityFormViewService, dataService, $state, sfeWorkOrderPriorityDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.sfeWorkOrderPriorityFormViewService = sfeWorkOrderPriorityFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        let self = this;

        this.newSfeWorkOrderPriorityRecord = {
            "businessUnit": this.userData.businessUnit,
            "whoModified":  this.userData.loginId
        };

        if (this.domain.newRecord) {
            this.changeRecordTo(this.newSfeWorkOrderPriorityRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('LANGUAGE_READY', function() {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('SFE_WORK_ORDER_PRIORITY_RECORD_CHANGED', function(event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_SFE_WORK_ORDER_PRIORITY_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_SFE_WORK_ORDER_PRIORITY_RECORD', function(event, arg) {
            self.changeRecordTo(self.newSfeWorkOrderPriorityRecord);
        } );

        $scope.$on('DELETE_SFE_WORK_ORDER_PRIORITY_RECORD', function(event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );

        $scope.$on('SAVE_SFE_WORK_ORDER_PRIORITY_CHANGES', (event) => {
            self.saveData();
        });
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    validationCheck() {
        if (!this.record.priority) {
            let warningMessage = this.vari[0].ENTER_PRIORITY;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        if (!this.record.prioritySequence || this.record.prioritySequence == 0) {
            let warningMessage = this.vari[0].ENTER_PRIORITY_SEQ;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "priority":         this.record.priority,
            "prioritySequence": this.record.prioritySequence,
            "businessUnit":     this.record.businessUnit,
            "isNew":            this.domain.newRecord,
            "RStatus":          this.domain.newRecord ? 'A' : this.record.RStatus
        };

        this.sfeWorkOrderPriorityFormViewService.saveOrUpdateSfeWorkOrderPriority(params).then(data => {
            let self = this;
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.sfeWorkOrderPriority) {
                let sfeWorkOrderPriorityRecord = data.sfeWorkOrderPriority;
                let index = self.domain.originalGridData.findIndex(item => item.priority == sfeWorkOrderPriorityRecord.priority);

                if (index != -1) {
                    self.domain.originalGridData[index] = sfeWorkOrderPriorityRecord;
                } else {
                    self.domain.originalGridData.push(sfeWorkOrderPriorityRecord);
                }

                index = self.domain.currentSfeWorkOrderPriorityGridResults.findIndex(item => item.priority == sfeWorkOrderPriorityRecord.priority);

                if (index != -1) {
                    self.domain.currentSfeWorkOrderPriorityGridResults[index] = sfeWorkOrderPriorityRecord;
                } else {
                    self.domain.currentSfeWorkOrderPriorityGridResults.push(sfeWorkOrderPriorityRecord);
                }

                self.domain.currentSelectedRecord = sfeWorkOrderPriorityRecord;
                self.changeRecordTo(sfeWorkOrderPriorityRecord);
                this.clearDomainFlags();
            }
        });
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityformview") {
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

export default SfeWorkOrderPriorityFormViewController;
