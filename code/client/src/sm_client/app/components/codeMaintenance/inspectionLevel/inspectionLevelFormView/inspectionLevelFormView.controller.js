// LINT_TAG 95A4308AA5715F893BB8CA628A0C0279432495E381C37D6F92CE2AD92B21C8C3
'use strict';
import $log from 'hlog';
import InspectionLevelController from '../inspectionLevel.controller'

class InspectionLevelFormViewController extends InspectionLevelController {
    constructor(inspectionLevelFormViewService, dataService, $state, inspectionLevelDomain, $stateParams, $q, $scope, $location, $timeout, inspectionLevelService) {
        super("inspectionLevelFormView", inspectionLevelService, dataService, $state, inspectionLevelDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.inspectionLevelFormViewService = inspectionLevelFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.inspectionLevelService = inspectionLevelService;
        this.timeout = $timeout;
        
        let newInspectionLevelRecord = {
            businessUnit: this.userData.businessUnit,
            tipDefault: 'F',
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newInspectionLevelRecord)
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('INSPECTION_LEVEL_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_INSPECTION_LEVEL_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_INSPECTION_LEVEL_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newInspectionLevelRecord);
        } );

        $scope.$on('DELETE_INSPECTION_LEVEL_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on('SAVE_INSPECTION_LEVEL_CHANGES', (event) => {
            this.saveData();
        });
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (this.domain.newRecord == false &&
                (this.objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
                    this.domain.currentSelectedRecord.tipDefault == 'T'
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

    validationCheck() {
        if (!this.record.inspectionLevel || this.record.inspectionLevel == '') {
            this.focusId = 'inspectionLevel';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_AN_INSPECTION_LEVEL_BEFORE_CONTINUING');
            angular.element('#warningInspectionLevelForm').modal('show');
            return true;
        }
        return false;
    }

    saveData(){
        if (this.validationCheck()) {
            return;
        }
        let params = {
            inspectionLevel: {
                ...this.record,
            },
            businessUnit: this.userData.businessUnit,
            isNew: this.domain.newRecord
        };

        this.inspectionLevelService.saveOrUpdateRecord(params).then(data => {
            if(data.message){
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                angular.element('#warningInspectionLevelForm').modal('show');
            } else if (data.inspectionLevel){
                if (!params.isNew) {
                    let inspectionLevel = angular.copy(data.inspectionLevel);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = inspectionLevel;
                    }
                    if (angular.equals(this.domain.currentInspectionLevelGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentInspectionLevelGridResults[this.domain.currentRecordIndex] = inspectionLevel;
                    }
                    this.domain.currentSelectedRecord = inspectionLevel;
                    this.record = data.inspectionLevel;
                } else {
                    this.record = data.inspectionLevel;
                    this.domain.originalGridData.push(this.record);
                    this.domain.currentInspectionLevelGridResults.push(this.record);
                    this.domain.currentRecordIndex = this.domain.currentInspectionLevelGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentInspectionLevelGridResults[this.domain.currentRecordIndex];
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

export default InspectionLevelFormViewController;
