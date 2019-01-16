// LINT_TAG 2534F42B9D084FA334819852293475E923C34E9D89D7306E0963C9C60CC8F906
'use strict';
import $log from 'hlog';
import SampleMethodController from '../sampleMethod.controller'

class SampleMethodFormViewController extends SampleMethodController {
    constructor(sampleMethodFormViewService, dataService, $state, sampleMethodDomain, $stateParams, $q, $scope, $location, $timeout, sampleMethodService) {
        super("sampleMethodFormView", sampleMethodService, dataService, $state, sampleMethodDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.sampleMethodFormViewService = sampleMethodFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.sampleMethodService = sampleMethodService;
        this.timeout = $timeout;
        
        let newSampleMethodRecord = {
            businessUnit: this.userData.businessUnit,
            samplForRiTrace: false,
            samplForIpTrace: false,
            tipDefault: 'F',
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newSampleMethodRecord)
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('SAMPLE_METHOD_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_SAMPLE_METHOD_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_SAMPLE_METHOD_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newSampleMethodRecord);
        } );

        $scope.$on('DELETE_SAMPLE_METHOD_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on('SAVE_SAMPLE_METHOD_CHANGES', (event) => {
            this.saveData();
        });
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (this.domain.newRecord == false &&
                (this.objectIsEmpty(this.domain.currentSelectedRecord) ||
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

    validationCheck(){
        if (!this.record.planCode || this.record.planCode == '') {
            this.focusId = 'planCode';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_SAMPLE_METHOD_BEFORE_CONTINUING');
            angular.element('#warningSampleMethodForm').modal('show');
            return true;
        }
        return false;
    }

    saveData(){
        if (this.validationCheck()) {
            return;
        }
        let params = {
            sampleMethod: {
                ...this.record,
                samplForRiTrace: this.record.samplForRiTrace ? 'T' : 'F',
                samplForIpTrace: this.record.samplForIpTrace ? 'T' : 'F',
            },
            isNew: this.domain.newRecord,
            businessUnit: this.userData.businessUnit
        };

        this.sampleMethodService.saveOrUpdateRecord(params).then(data => {
            if(data.message){
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                angular.element('#warningSampleMethodForm').modal('show');
            } else if (data.sampleMethod) {
                data.sampleMethodRecord = data.sampleMethod;
                data.sampleMethodRecord.samplForRiTrace = data.sampleMethodRecord.samplForRiTrace == 'T' ? true : false;
                data.sampleMethodRecord.samplForIpTrace = data.sampleMethodRecord.samplForIpTrace == 'T' ? true : false;
                if (!params.isNew) {
                    let sampleMethodRecord = angular.copy(data.sampleMethodRecord);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = sampleMethodRecord;
                    }
                    if (angular.equals(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex] = sampleMethodRecord;
                    }
                    this.domain.currentSelectedRecord = sampleMethodRecord;
                    this.record = data.sampleMethodRecord;
                } else {
                    this.record = data.sampleMethodRecord;
                    this.domain.originalGridData.push(this.record);
                    this.domain.currentSampleMethodGridResults.push(this.record);
                    this.domain.currentRecordIndex = this.domain.currentSampleMethodGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex];
                }
                this.timeout(() => {
                    this.clearDomainFlags();
                }, 0);
            }
        })
    }

    warningModalClickOK() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = null;
        }
    }
}

export default SampleMethodFormViewController;
