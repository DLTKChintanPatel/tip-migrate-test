// LINT_TAG 5EC8804F96C1320E0AD1DB399A349FA805533DFB92CAB1CB04E29D10C8C00A6C
'use strict';
import $log from 'hlog';
import ComponentController from './../../../components.controller';

class RiMaintainLocByInspectionController extends ComponentController {
    constructor ( name, dataService, rimaintainlocbyinspectiondomain, rimaintainlocbyinspectionservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = rimaintainlocbyinspectiondomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.riMaintainLocByInspectionService = rimaintainlocbyinspectionservice;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.findFormLoaded = {};

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.updateReadOnly();

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.validateUnAuthorizedAccess("RIfrmLocationField2");
    }

    // save data
    saveData() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        this.segmentScope.$broadcast('CANCEL_DATA');
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.originalSelectedRecord = record;
        this.domain.currentSelectedRecord = angular.copy(record);
        this.updateReadOnly();
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    updateReadOnly() {
        console.log(`XXXXX RIfrmLocationField: ${this.userData.menuAccessMap.RIfrmLocationField2 ? this.userData.menuAccessMap.RIfrmLocationField2.accessType : "none"}`);
        console.log(`XXXXX currentSelectedRecord.businessUnit: ${this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.businessUnit : "none"}`);
        console.log(`XXXXX userData.businessUnit: ${this.userData.businessUnit}`);
        this.domain.readOnly = !this.userData.menuAccessMap.RIfrmLocationField2 ||
            this.userData.menuAccessMap.RIfrmLocationField2.accessType != 'E' ||
            !this.domain.currentSelectedRecord ||
            this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    dataChanged() {
        if (!this.domain.dataLoading) {
            this.domain.saveDataDisable = false;
        }
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }
}

export default RiMaintainLocByInspectionController;
