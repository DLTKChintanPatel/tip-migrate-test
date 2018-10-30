// LINT_TAG 1A3298FBF17E3DFF388B782BB02516EE14842F6478045D008469B401DDB1B1D4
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
        if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.elsn > 0){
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
                    } else if (data.data.message == "EL_LOGIN_IDS_IS_INVALID") {
                        this.warningMessage = this.vari[0].EL_LOGIN_IDS_IS_INVALID;
                        this.warningMessage = this.getReplacedWarningMessage(this.warningMessage, "%1%", data.data.invalidData);
                        angular.element('#elWarningModal').modal('show');
                    }
                    else if (data.data.message == "EL_PART_NUMBERS_IS_INVALID") {
                        this.warningMessage = this.vari[0].EL_PART_NUMBERS_IS_INVALID;
                        this.warningMessage =this.getReplacedWarningMessage(this.warningMessage, "%1%", data.data.invalidData);
                        angular.element('#elWarningModal').modal('show');
                    }
                    else if (data.data.message == "EL_COUNTRY_CODES_IS_INVALID") {
                        this.warningMessage = this.vari[0].EL_COUNTRY_CODES_IS_INVALID;
                        this.warningMessage = this.getReplacedWarningMessage(this.warningMessage, "%1%", data.data.invalidData);
                        angular.element('#elWarningModal').modal('show');
                    }
                     else {
                        this.warningMessage = data.data.message;
                        angular.element('#elWarningModal').modal('show');
                    }

                } else {
                    this.domain.currentSelectedRecord = data.data.exportLicenseRecord;
                    this.domain.exportLicenseRelations = data.data.exportLicenseRelations;
                    this.domain.orignialExportLicenseRelations = angular.copy(this.domain.exportLicenseRelations);
                    this.isDeleting = false;
                    this.domain.currentSelectedRecord.isCommentUpdating = false;
                    this.updateExportLicenseGridList(params, data.data);
                    this.resetNavFlags();
                    this.scope.$broadcast('RELOAD_DATA');
                    this.isDeleting = false;
                }
            });

    }

    updateExportLicenseGridList(params, result){
        if(params.isNew){
            this.domain.exportLicenseListGridData.push(result.exportLicenseRecord)
        }
        else if(params.isDeleting){
            this.domain.exportLicenseListGridData.splice(this.domain.exportLicenseListGridData.indexOf(params.exportLicenseRecord), 1);
        }
    }

    deleteRecord() {
        this.isDeleting = true;
        this.saveData();
    }

    cancelData() {
        this.domain.currentSelectedRecord.isCommentUpdating = false;
        this.domain.recordEdited = false;
        this.resetNavFlags();
        this.scope.$broadcast('CANCEL_DATA');
    }

    resetNavFlags(){
        this.domain.saveDataDisable = true; // accessTypeCheck
        this.domain.deleteDisable = (this.domain.exportLicenseListGridData && this.domain.exportLicenseListGridData.length > 0 && this.domain.accessType == "E")? false : true;
        this.domain.createNewDisable = this.domain.accessType != "E";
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

    dataChanged(){
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
    }

    getReplacedWarningMessage(warningMessage, patterToBePlaced, dataValue){
        return warningMessage.replace(patterToBePlaced, dataValue);
    }

}

export default ExportLicenseController;
