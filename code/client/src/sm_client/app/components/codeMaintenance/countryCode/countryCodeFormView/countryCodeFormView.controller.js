// LINT_TAG 79F4537C6AB746CCE632F9CF3ABE3357953870D245D6B81A72F7D429E9216D9D
'use strict';
import $log from 'hlog';
import CountryCodeController from '../countryCode.controller'

class CountryCodeFormViewController extends CountryCodeController {
    constructor(countryCodeFormViewService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, $location, $timeout) {
        super("countryCodeFormView",countryCodeFormViewService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.countryCodeFormViewService = countryCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        let self = this;
        
        this.newCountryCodeRecord = {
            whoModified: this.userData.loginId
        };

        if (this.domain.newRecord) {
            this.changeRecordTo(this.newCountryCodeRecord)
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

    validationCheck(){
        if( !this.record.countryCode ) {
            this.warningMessage = this.vari[0].ENTER_COUNTRY_CODE;
            angular.element('#countryCodeForm').modal('show');
            return true
        }
        return false;
    }

    saveData(){
        if ( this.validationCheck() ) {
            return;
        }
        let params = {
            gCountryCode: {
                ...this.record,
                rstatus: this.domain.newRecord ? 'A' : this.record.rstatus
            },
        };

        this.countryCodeFormViewService.saveOrUpdateCountryCode(params).then(data => {
            let self = this;
            if(data.message){
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#countryCodeForm').modal('show');
            } else if (data.gCountryCode){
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
}

export default CountryCodeFormViewController;
