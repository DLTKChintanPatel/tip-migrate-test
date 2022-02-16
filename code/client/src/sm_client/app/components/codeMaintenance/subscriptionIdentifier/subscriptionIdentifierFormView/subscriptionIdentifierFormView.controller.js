// LINT_TAG 61857962C9E12EAF6DC808AB741EA64C587137FBE13CC6FE95D11763697E6AAC
'use strict';
import $log from 'hlog';
import SubscriptionIdentifierController from '../subscriptionIdentifier.controller';

class SubscriptionIdentifierFormViewController extends SubscriptionIdentifierController {
    constructor(subscriptionIdentifierFormViewService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope, $location, $timeout, subscriptionIdentifierService, messageDialogBoxService) {
        super("subscriptionidentifierformview", subscriptionIdentifierFormViewService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.subscriptionIdentifierFormViewService = subscriptionIdentifierFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.subscriptionIdentifierService = subscriptionIdentifierService;
        this.domain = subscriptionIdentifierDomain;
        this.timeout = $timeout;
        this.record = {};
        let newSubscriptionIdentifierRecord = {
            "businessUnit": this.userData.businessUnit,
            "tipDefault_":  false,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newSubscriptionIdentifierRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('SUBSCRIPTION_IDENTIFIER_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_SUBSCRIPTION_IDENTIFIER_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_SUBSCRIPTION_IDENTIFIER_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newSubscriptionIdentifierRecord);
        });

        $scope.$on('DELETE_SUBSCRIPTION_IDENTIFIER_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_SUBSCRIPTION_IDENTIFIER_CHANGES', (event) => {
            this.saveData();
        });

        this.readOnly = false;
        if (this.domain.accessType != "E") {
            this.readOnly = true;
        }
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
        if ( !this.record.subscriptionIdent ) {
            let warningMessage = this.vari[0].ENTER_SUBSCRIPTION_IDENTIFIER;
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
            "subscriptionIdentifierRecord": {
                ...this.record,
                "subscriptionDesc": this.record.subscriptionDesc,
                "tipDefault":       this.record.tipDefault_ ? 'T' : 'F',
                "rstatus":          this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew": this.domain.newRecord
        };

        if (this.domain.newRecord) {
            params.subscriptionIdentifierRecord = {
                ...params.subscriptionIdentifierRecord,
                "subscriptionIdent": this.record.subscriptionIdent,
            };
        }

        this.subscriptionIdentifierFormViewService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                //DUPLICATE_RECORD_IN_OTHER_BU
                warningMessage = warningMessage.replace("%1%", this.vari[0].SUBSCRIPTION_IDENTIFIER);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.subscriptionIdentifierRecord) {
                if (!params.isNew) {
                    let subscriptionIdentifierRecord = angular.copy(data.subscriptionIdentifierRecord);
                    subscriptionIdentifierRecord.tipDefault_ = (subscriptionIdentifierRecord.tipDefault == 'T') ? true : false;
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = subscriptionIdentifierRecord;
                    }
                    if (angular.equals(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex] = subscriptionIdentifierRecord;
                    }
                    this.domain.currentSelectedRecord = subscriptionIdentifierRecord;
                    this.record = subscriptionIdentifierRecord;
                } else {
                    this.record = Object.assign(data.subscriptionIdentifierRecord,
                        { "tipDefault_": data.subscriptionIdentifierRecord.tipDefault == "T" });
                    this.domain.currentSubscriptionIdentifierGridResults.push(angular.copy(this.record));
                    this.domain.originalGridData.push(angular.copy(this.record));
                    this.domain.currentSelectedRecord = angular.copy(this.record);
                    this.domain.currentRecordIndex = this.domain.currentSubscriptionIdentifierGridResults.length - 1;
                }
                this.clearDomainFlags();
            }
        });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SubscriptionIdentifierFormViewController;
