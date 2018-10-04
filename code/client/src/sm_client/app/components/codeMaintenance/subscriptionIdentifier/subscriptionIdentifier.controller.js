// LINT_TAG A56D85FE172A03F4F72351C3BF990535CC5FEA673F98C2AC26A734D8604FE941
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class SubscriptionIdentifierController extends ComponentController {
    constructor(name, subscriptionIdentifierService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.domain = subscriptionIdentifierDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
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
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element("#cmWarningDelete").modal('show');
    }

    reactivateSelectedRecord() {
        let params = {
            subscriptionIdentifierRecord: {
                ...this.domain.currentSelectedRecord,
                tipDefault: this.domain.currentSelectedRecord.tipDefault ? 'T' : 'F',
                rstatus: 'A'
            },
            isNew: false
        };

        this.subscriptionIdentifierService.deleteOrReactivateSubscriptionIdentifierRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningSubscriptionIdentifier').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    deleteSelectedRecord() {
        let params = {
            subscriptionIdentifierRecord: {
                ...this.domain.currentSelectedRecord,
                tipDefault: this.domain.currentSelectedRecord.tipDefault ? 'T' : 'F',
                rstatus: 'I'
            },
            isNew: false
        };

        this.subscriptionIdentifierService.deleteOrReactivateSubscriptionIdentifierRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningSubscriptionIdentifier').modal('show');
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
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        angular.element('#warningSubscriptionIdentifier').modal('show');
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
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#warningSubscriptionIdentifier').modal('show');
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

}

export default SubscriptionIdentifierController;
