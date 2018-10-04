// LINT_TAG A218D2509E07ECE739F811621581ED4134726B1307B0C4FD59702A03020306D7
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

    duplicationCheck(){
        return false;
    }

    saveData(){
        if (this.duplicationCheck()) {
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
                this.scope.$emit("SET_WARNING_MESS", data.message);
                angular.element('#warningMess').modal('show');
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
