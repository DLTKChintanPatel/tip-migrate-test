// LINT_TAG 704A9C444B7DB6E970127285E0B2ABD2000B6BF593EAA8258F499263B03523A6
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class SubscriptionIdentifierController extends ComponentController {
    constructor(name, subscriptionIdentifierService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = subscriptionIdentifierDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.subscriptionIdentifierService = subscriptionIdentifierService;
        this.vari = this.dataService.returnLanguage();
        console.log("SubscriptionIdentifier:", this);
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
        if (!this.$state.previousState.name.includes("app.codemaintenance.subscriptionidentifier")) {
            this.domain.clear();
        }
        let accessType = this.userData.menuAccessMap.ACfrmGSubscriptionIdent330.accessType;
        if (accessType == 'E') {
            this.readOnly = false;
        } else {
            this.readOnly = true;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSubscriptionIdentifierGridResults && this.domain.currentSubscriptionIdentifierGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSubscriptionIdentifierGridResults && this.domain.currentSubscriptionIdentifierGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSubscriptionIdentifierGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSubscriptionIdentifierGridResults && this.domain.currentSubscriptionIdentifierGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSubscriptionIdentifierGridResults && this.domain.currentSubscriptionIdentifierGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentSubscriptionIdentifierGridResults.length - 1;
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('SUBSCRIPTION_IDENTIFIER_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SUBSCRIPTION_IDENTIFIER);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "subscriptionIdentifierRecord": {
                            ...this.domain.currentSelectedRecord,
                            "tipDefault": this.domain.currentSelectedRecord.tipDefault_ ? 'T' : 'F',
                            "rstatus":    'A'
                        },
                        "isNew":          false,
                        "isReactivating": true
                    };

                    this.subscriptionIdentifierService.deleteOrReactivateSubscriptionIdentifierRecord(params).then(data => {
                        if (data.message) {
                            let message = data.message;
                            let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            warningMessage = warningMessage.replace("%1%", this.vari[0].SUBSCRIPTION_IDENTIFIER);
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "subscriptionIdentifierRecord": {
                ...this.domain.currentSelectedRecord,
                "tipDefault": this.domain.currentSelectedRecord.tipDefault_ ? 'T' : 'F',
                "rstatus":    'I'
            },
            "isNew": false
        };

        this.subscriptionIdentifierService.deleteOrReactivateSubscriptionIdentifierRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentSubscriptionIdentifierGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentSubscriptionIdentifierGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentSubscriptionIdentifierGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_SUBSCRIPTION_IDENTIFIER_RECORD');
    }

    createNewSubscriptionIdentifier() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.subscriptionidentifier.subscriptionidentifierformview');
        this.segmentScope.$broadcast('CREATE_SUBSCRIPTION_IDENTIFIER_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_SUBSCRIPTION_IDENTIFIER_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_SUBSCRIPTION_IDENTIFIER_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    allowPrev() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.originalGridData.length - 1);
    }
}

export default SubscriptionIdentifierController;
