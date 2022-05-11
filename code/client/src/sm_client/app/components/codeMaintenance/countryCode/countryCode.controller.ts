// LINT_TAG 1F67BF34AF5562C3FCE17EFD754B658B28063FE57CCF335FFA82CEA5D0A0C59B
'use strict';
import ComponentController from '../../components.controller';
import MessageDialogBox from '../../messageDialogBox/messageDialogBox';
import CountryCodeDomain from './countryCode.domain';


class CountryCodeController extends ComponentController {
    domain: CountryCodeDomain;
    messageDialogBoxService: any;
    scope: any;
    countryCodeService: any;
    readOnly: boolean;

    constructor(name, countryCodeService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = countryCodeDomain;
        this.scope = $scope;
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
            if (doLogout === undefined) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        //TODO: previousState was not being found after integrating angular-hybrid, commenting it to skip the failure for now
        // if (!this.$state.previousState.name.includes("app.codemaintenance.countrycode")) {
        //     this.domain.clear();
        // }

        this.readOnly = this.userData.menuAccessMap.ACfrmAcCountryCode330.accessType == 'E' ? false : true;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentCountryCodeGridResults.length - 1;
        this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.currentCountryCodeGridResults && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.currentCountryCodeGridResults && this.domain.currentRecordIndex < this.domain.currentCountryCodeGridResults.length - 1;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.scope.$broadcast('COUNTRY_CODE_RECORD_CHANGED');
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
                            this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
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
                this.$state.go("app.codemaintenance.countrycode.countrycodelist", {}, { "reload": "app.codemaintenance.countrycode.countrycodelist" });
            }
        });
    }

    removeFromGrid() {
        this.domain.currentCountryCodeGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter((item) => item !== this.domain.currentSelectedRecord);
        if (this.domain.currentCountryCodeGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentCountryCodeGridResults.length) {
            this.domain.currentRecordIndex--;
        }
    }

    createNewCountryCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.$state.go('app.codemaintenance.countrycode.countrycodeformview');
        this.scope.$broadcast('CREATE_COUNTRY_CODE_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.scope.$broadcast('CANCEL_COUNTRY_CODE_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.scope.$broadcast('SAVE_COUNTRY_CODE_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
}

export default CountryCodeController;
