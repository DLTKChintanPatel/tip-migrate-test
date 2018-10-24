// LINT_TAG 7B1AB3135DB1BB4855B685AAA2345378D8B37B76F7BE6336FEEE791FBA0EEC93
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class ExportLicenseFormViewController extends ExportLicenseController {
    constructor(exportLicenseFormViewService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice) {
        super('exportLicenseFormView', dataService, exportlicensedomain, exportLicenseFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.exportLicenseFormViewService = exportLicenseFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        this.getMemoText();
        let self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        if (this.domain.currentSelectedRecord) {
            this.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
        }else{
            this.attachmentGrp = 0;
        }
        self.exportLicenseFormViewAttachSettings = {
            "isViewOnly": true,
            "moduleType": "AC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": this.attachmentGrp,
            "viewingDoc": false
        };

        $scope.$on('EXPORT_LICENSE_CHANGED', function (event, arg) {
            self.domain.recordEdited = false;
        });

        $scope.$on('CANCEL_DATA', function (event, arg) {
            this.domain.currentSelectedRecord = this.domain.copycurrentSelectedRecord;
        });
        
        $scope.$on('CREATE_EXPORT_LICENSE_DATA', function (event, arg) {
            this.domain.copycurrentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
            self.domain.currentSelectedRecord = {};
        });
        
        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicenseFormView tip:logout");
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

    getMemoText() {
        if (this.domain.currentSelectedRecord) {
            let parm = {};
            parm.moduleType = 'AC';
            parm.businessUnit = this.domain.currentSelectedRecord.businessUnit;
            parm.rStatus = 'A';
            parm.mtsn = this.domain.currentSelectedRecord.exportCommentMtsn;
            this.dataService.getStandardRemarkMemo(parm).then(data => {
                if (data.data.message) {
                    this.domain.currentSelectedRecord.memoText = "";
                } else {
                    this.domain.currentSelectedRecord.memoText = data.data.text;
                }
            });
        }
    }

    commentModified(){
        this.domain.currentSelectedRecord.isCommentUpdating = true;
        this.dataModified();
    }
    dataModified() {
        this.domain.copycurrentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }


}

export default ExportLicenseFormViewController;
