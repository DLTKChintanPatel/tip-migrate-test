// LINT_TAG 878C4040F605D615DA926F7B6B5E1AACE59B7907A9DE35D241948B0B8FCF13D0
'use strict';
import $log from 'hlog';
import CustomerTypeController from '../customerType.controller';

class CustomerTypeFormViewController extends CustomerTypeController {
    constructor(customerTypeFormViewService, dataService, $state, customerTypeDomain, $stateParams, $q, $scope, $location, $timeout, customerTypeService, messageDialogBoxService) {
        super("customerTypeFormView", customerTypeService, dataService, $state, customerTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.customerTypeFormViewService = customerTypeFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewCustomerTypeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('CUSTOMER_TYPE_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewCustomerTypeRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_CUSTOMER_TYPE_CHANGES', (event) => {
            this.saveData();
        });
    }

    getNewCustomerTypeRecord() {
        return {
            "businessUnit": this.userData.businessUnit
        };
    }

    isFieldReadOnly() {
        return this.domain.isScreenReadOnly ||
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
            if (this.userData.menuAccessMap.CHfrmChCustomerTypeCode509 && this.userData.menuAccessMap.CHfrmChCustomerTypeCode509.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let validate = true;
        if (!this.record.customerType) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_CUSTOMER_TYPE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_CUSTOMER_TYPE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_CUSTOMER_TYPE_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            validate = false;
        }
        return validate;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            "customerType": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord
        };

        this.customerTypeService.updateSaveCustomerType(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CUSTOMER_TYPE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.customerType) {
                this.domain.currentSelectedRecord = data.customerType;
                let index = this.domain.originalGridData.findIndex(item => item.customerType == this.domain.currentSelectedRecord.customerType);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.customerType == this.domain.currentSelectedRecord.customerType);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
                }
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
            }
        });
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited) {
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

export default CustomerTypeFormViewController;
