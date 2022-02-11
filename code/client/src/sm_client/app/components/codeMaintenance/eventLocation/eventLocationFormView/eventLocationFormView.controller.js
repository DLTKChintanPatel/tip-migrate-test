// LINT_TAG 8A81EBA57DB2DA7F9C35DAA75413368C15A2E17E074AB141C1E295E861E10391
'use strict';
import $log from 'hlog';
import EventLocationController from '../eventLocation.controller';

class EventLocationFormViewController extends EventLocationController {
    constructor(eventLocationFormViewService, dataService, $state, eventLocationDomain, $stateParams, $q, $scope, $location, $timeout, eventLocationService, messageDialogBoxService) {
        super("eventLocationFormView", eventLocationService, dataService, $state, eventLocationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.eventLocationFormViewService = eventLocationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.eventLocationService = eventLocationService;
        this.timeout = $timeout;

        let newEventLocationRecord = {
            "businessUnit": this.userData.businessUnit,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newEventLocationRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('EVENT_LOCATION_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_EVENT_LOCATION_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_EVENT_LOCATION_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newEventLocationRecord);
        });

        $scope.$on('DELETE_EVENT_LOCATION_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_EVENT_LOCATION_CHANGES', (event) => {
            this.saveData();
        });
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (this.domain.newRecord == false &&
                (this.objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.rstatus != 'A' ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }

    valueChanged() {
        super.recordIsEdited();
    }

    validationCheck() {
        if (!this.record.eventLocation || this.record.eventLocation == '') {
            this.focusId = 'eventLocation';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_EVENT_LOCATION_BEFORE_CONTINUING');
            angular.element('#warningEventLocationForm').modal('show');
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "eventLocation": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit,
        };

        this.eventLocationService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].EVENT_LOCATION);
                angular.element('#warningEventLocationForm').modal('show');
            } else if (data.eventLocation) {
                if (!params.isNew) {
                    let eventLocation = angular.copy(data.eventLocation);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = eventLocation;
                    }
                    if (angular.equals(this.domain.currentEventLocationGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentEventLocationGridResults[this.domain.currentRecordIndex] = eventLocation;
                    }
                    this.domain.currentSelectedRecord = eventLocation;
                    this.record = data.eventLocation;
                } else {
                    this.record = data.eventLocation;
                    this.domain.originalGridData.push(this.record);
                    this.domain.currentEventLocationGridResults.push(this.record);
                    this.domain.currentRecordIndex = this.domain.currentEventLocationGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentEventLocationGridResults[this.domain.currentRecordIndex];
                }
                this.timeout(() => {
                    this.clearDomainFlags();
                }, 0);
            }
        });
    }

    warningModalClickOK() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = null;
        }
    }
}

export default EventLocationFormViewController;
