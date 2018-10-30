// LINT_TAG 4C54C1E85291C36925D7775B1E1358BC5BB1089F0149D006A6A29023BA26A798
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';
import GridController from './../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../grid/grid.controller';

class ExportLicenseController extends ComponentController {
    constructor(name, dataService, exportlicensedomain, exportlicenseservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = exportlicensedomain;
        this.Scope = $scope.vm;
        this.scope = $scope;
        this.$state = $state;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.exportLicenseService = exportlicenseservice;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("ExportLicenseController tip:logout");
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

    }

    loadExportLicenseData(onClick) {
        $log.info('loadExportLicenseData');
        let params = {
            elsn: this.domain.currentSelectedRecord.elsn,
            businessUnit: this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.getExportLicenseData(params)
            .then(data => {
                $log.info('getExportLicenseData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#elWarningModal').modal('show');
                } else {
                    this.domain.exportLicenseRelations = data.data.exportLicenseRelations;
                    this.domain.orignialExportLicenseRelations = angular.copy(this.domain.exportLicenseRelations);
                    if(onClick){
                        this.navToFormViewTab();
                    } else {
                        this.scope.$broadcast('EXPORT_LICENSE_CHANGED');
                    }
                }
            });
    }

    createNewRecord() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.scope.$broadcast('CREATE_EXPORT_LICENSE_DATA');
    }

    saveData() {
        let params = {
            "exportLicenseRecord": this.domain.currentSelectedRecord,
            "exportLicenseRelations": this.domain.exportLicenseRelations,
            "loginId": this.userData.loginId,
            "isNew": this.domain.currentSelectedRecord.acExportLicensePk == 0 ? true : false,
            "isDeleting": this.isDeleting,
            "isCommentUpdating": this.domain.currentSelectedRecord.isCommentUpdating,
            "commentText": this.domain.currentSelectedRecord.memoText
        }

        this.dataService.saveUpdateExportLicenseData(params)
            .then(data => {
                $log.info('saveUpdateExportLicenseData: ', data);
                if (data.data.message) {
                    if (data.data.message == "RECORD_NOT_FOUND") {
                        this.warningMessage = this.vari[0].RECORD_NOT_FOUND;
                        angular.element('#elWarningModal').modal('show');
                    } else {
                        this.warningMessage = data.data.message;
                        angular.element('#elWarningModal').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.data.exportLicenseRecord;
                    this.domain.exportLicenseRelations = data.data.exportLicenseRelations;
                    this.isDeleting = false;
                    this.domain.currentSelectedRecord.isCommentUpdating = false;
                }
            });

    }

    deleteRecord() {
        this.isDeleting = true;
        this.saveData();
    }

    cancelData() {
        this.domain.currentSelectedRecord.isCommentUpdating = false;
        this.domain.recordEdited = false;
        this.scope.$broadcast('CANCEL_DATA');
    }

    reactivate(){
        this.domain.currentSelectedRecord.RStatus =  "A";
        this.scope.$broadcast('REACTIVATE_RECORD');
        this.saveData();
    }

    getLoginRecordsFromDomain(element){
        return element.recordType == "L";
    }

    getCountryRecordsFromDomain(element){
        return element.recordType == "C";
    }

    getUpperPartRecordsFromDomain(element){
        return element.recordType == "U";
    }

    getLowerPartRecordsFromDomain(element){
        return element.recordType == "P";
    }


    prevRecord() {
        if (this.domain.exportLicenseListGridData && this.domain.exportLicenseListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.domain.currentSelectedRecord = this.domain.exportLicenseListGridData[this.domain.currentRecordIndex];
            this.loadExportLicenseData(false);
        }
    }

    nextRecord() {
        if (this.domain.exportLicenseListGridData && this.domain.exportLicenseListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.exportLicenseListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.domain.currentSelectedRecord = this.domain.exportLicenseListGridData[this.domain.currentRecordIndex];
            this.loadExportLicenseData(false);
        }
    }

    firstRecord() {
        if (this.domain.exportLicenseListGridData && this.domain.exportLicenseListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = this.domain.exportLicenseListGridData[this.domain.currentRecordIndex];
            this.loadExportLicenseData(false);
        }
    }

    lastRecord() {
        if (this.domain.exportLicenseListGridData && this.domain.exportLicenseListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.exportLicenseListGridData.length - 1;
            this.domain.currentSelectedRecord = this.domain.exportLicenseListGridData[this.domain.currentRecordIndex];
            this.loadExportLicenseData(false);
        }
    }

    allowPrev() {
        return (this.domain.exportLicenseListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.exportLicenseListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.exportLicenseListGridData.length - 1)) ? true : false;
    }


    navToListTab() {
        this.$state.go('app.exportlicense.exportlicensegridview');
    }

    navToFormViewTab() {
        this.$state.go('app.exportlicense.exportlicenseformview');
    }

}

export default ExportLicenseController;
