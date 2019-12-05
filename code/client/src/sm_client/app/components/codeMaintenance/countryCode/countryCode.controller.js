// LINT_TAG 4D2544A40A8635F4D2557C0797A56FD97DFCC78358A03F4455D8E929D73A2B2E
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class CountryCodeController extends ComponentController {
    constructor(name, countryCodeService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = countryCodeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.countryCodeService = countryCodeService;
        this.vari = this.dataService.returnLanguage();
        console.log("CountryCode:", this);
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
        if (!this.$state.previousState.name.includes("app.codemaintenance.countrycode")) {
            this.domain.clear();
        }

        this.readOnly = this.userData.menuAccessMap.ACfrmAcCountryCode330.accessType == 'E' ? false : true;
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentCountryCodeGridResults && this.domain.currentCountryCodeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentCountryCodeGridResults && this.domain.currentCountryCodeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentCountryCodeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentCountryCodeGridResults && this.domain.currentCountryCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentCountryCodeGridResults && this.domain.currentCountryCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentCountryCodeGridResults.length - 1;
            this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('COUNTRY_CODE_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].COUNTRY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "gCountryCode": {
                            ...this.domain.currentSelectedRecord,
                            "rstatus": 'A'
                        }
                    };
                    this.countryCodeService.deleteOrReactivateCountryCodeRecord(params).then(data => {
                        if (!data.success) {
                            let warningMessage = data.message;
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
            "gCountryCode": {
                ...this.domain.currentSelectedRecord,
                "rstatus": 'I'
            }
        };

        this.countryCodeService.deleteOrReactivateCountryCodeRecord(params).then(data => {
            if (!data.success) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentCountryCodeGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item, this.domain.currentSelectedRecord));
        if (this.domain.currentCountryCodeGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentCountryCodeGridResults.length) {
            this.domain.currentRecordIndex--;
        }
        this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
    }

    createNewCountryCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.$state.go('app.codemaintenance.countrycode.countrycodeformview');
        this.Scope.$broadcast('CREATE_COUNTRY_CODE_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.Scope.$broadcast('CANCEL_COUNTRY_CODE_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_COUNTRY_CODE_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.newRecord || this.domain.recordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default CountryCodeController;
