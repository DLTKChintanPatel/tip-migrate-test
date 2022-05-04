// LINT_TAG 7E9676C6BA20889C155F3C0CC3EB81A0AE24F7DC4817AC4C2E34835D42F3433F
'use strict';
import angular from 'angular';
import CountryCodeController from '../countryCode.controller';

class CountryCodeFormViewController extends CountryCodeController {
    location: any;
    countryCodeFormViewService: any;
    parentScope: any;
    timeout: any;
    newCountryCodeRecord: { whoModified: any; };
    record: any;
    constructor(countryCodeFormViewService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("countryCodeFormView", countryCodeFormViewService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.countryCodeFormViewService = countryCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        let self = this;

        this.newCountryCodeRecord = {
            "whoModified": this.userData.loginId
        };

        if (this.domain.newRecord) {
            this.changeRecordTo(this.newCountryCodeRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('COUNTRY_CODE_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_COUNTRY_CODE_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_COUNTRY_CODE_RECORD', function (event, arg) {
            self.changeRecordTo(self.newCountryCodeRecord);
        } );

        $scope.$on('DELETE_COUNTRY_CODE_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );

        $scope.$on('SAVE_COUNTRY_CODE_CHANGES', (event) => {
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
        if ( !this.record.countryCode ) {
            let warningMessage = this.vari[0].ENTER_COUNTRY_CODE;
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
            "gCountryCode": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
        };

        this.countryCodeFormViewService.saveOrUpdateCountryCode(params).then(data => {
            let self = this;
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.gCountryCode) {
                let countryCodeRecord = data.gCountryCode;
                countryCodeRecord.dateModifiedValue = self.dateToFrmtDateDetailed(countryCodeRecord.dateModified);
                let index = self.domain.originalGridData.findIndex(item => item.countryCode == countryCodeRecord.countryCode);
                if (index != -1) {
                    self.domain.originalGridData[index] = countryCodeRecord;
                } else {
                    self.domain.originalGridData.push(countryCodeRecord);
                }

                index = self.domain.currentCountryCodeGridResults.findIndex(item => item.countryCode == countryCodeRecord.countryCode);
                if (index != -1) {
                    self.domain.currentCountryCodeGridResults[index] = countryCodeRecord;
                } else {
                    self.domain.currentCountryCodeGridResults.push(countryCodeRecord);
                }
                self.domain.currentSelectedRecord = countryCodeRecord;
                self.changeRecordTo(countryCodeRecord);
                this.clearDomainFlags();
            }
        });
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.codemaintenance.countrycode.countrycodeformview") {
            return false;
        }
        return true;
    }

    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", super.getGoingToState() );
    //             if (this.domain.recordEdited && this.checkGoingToStateToSaveModifiedData()) {
    //                 event.preventDefault();
    //                 let warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             }
    //             doLogout = false;

    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //             super.cleanup("unloadHandler");
    //             break;
    //         case "tip:logout":
    //             $log.info( "unloadHandler" );
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }
}

export default CountryCodeFormViewController;
