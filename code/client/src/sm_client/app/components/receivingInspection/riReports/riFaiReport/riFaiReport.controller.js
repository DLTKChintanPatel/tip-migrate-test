// LINT_TAG 8907D3E8BC20C8081CB16A1CF25A8D3E37F0D6010039A55238EF850381973D6A
'use strict';
import $log from 'hlog';

import ComponentController from '../../../components.controller';

import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openManufacturerFindForm } from '../../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import moment from 'moment';

class RiFaiReportController extends ComponentController {
    constructor(dataService, riFaiReportService, riFaiReportDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('rifaireport', dataService, $state, $q, $scope, riFaiReportDomain);

        this.dataService = dataService;
        this.riFaiReportService = riFaiReportService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.findFormLoaded = {};
        this.clearFields();

        let self = this;

        $scope.$on('tip:logout', () => {
            $log.info("RiFaiController tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    validateFaiDateRange() {
        if (this.firstDateFrom && this.firstDateTo && moment(this.firstDateFrom).isAfter(this.firstDateTo)) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    $('#firstDateFrom').trigger('focus');
                });
            return false;
        }
        return true;
    }

    runReport() {
        // validate
        if ( this.params.risn || this.params.partNumber || this.params.partRevision || this.firstDateFrom || this.firstDateTo ||
                this.params.serialNum || this.params.reviewedBy || this.params.receiverNum || this.params.manufacturer ||
                this.params.vNumber || this.params.siteCode ) {
            if (this.firstDateFrom) {
                this.params.firstDateFrom = this.dateToFrmtDate(this.firstDateFrom);
            }
            if (this.firstDateTo) {
                this.params.firstDateTo = this.dateToFrmtDate(this.firstDateTo);
            }
            if (this.validateFaiDateRange()) {
                this.getFaiReport();
            }
        } else {
            this.messageDialogBoxService.show("RPT_GEN_AT_LEAST_ONE", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    getFaiReport() {
        let self = this;
        this.dataService.getRiFaiReport(this.params).then( result => {
            let message = result.headers('Warning');
            if (message) {
                self.messageDialogBoxService.show(message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                var contentDispositionHeader = result.headers('Content-Disposition');
                var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                var file = new Blob([ result.data ], { "type": 'octet/stream' });
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(file);
                dllink.setAttribute("download", fileName);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
            }
        });
    }

    clearFields() {
        this.params = {};
        this.firstDateFrom = null;
        this.firstDateTo = null;
        this.params.businessUnit = this.userData.businessUnit;
        this.params.loginId = this.userData.loginId;
    }

    partNumberFind() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(rows) {
        this.params.partNumber = rows[0].partNumber;
        this.params.partRevision = rows[0].partRevision;
    }

    manufacturerFind() {
        this.findFormLoaded.manufacturer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#manufacturerQuery').modal('show');
            openManufacturerFindForm(this);
        }, 0);
    }

    manufacturerFindFormGridClickOK(rows) {
        angular.element('#manufacturerQuery').modal('hide');
        this.params.manufacturer = rows[0].manufacturer;
    }

    supplierFind() {
        this.findFormLoaded.supplier = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this, null, false, false);
        }, 0);
    }

    supplierFindFormGridClickOK(row) {
        angular.element('#supplierQuery').modal('hide');
        this.params.supplier = row.supplier;
        let params = {
            "businessUnit": row.businessUnit,
            "supplier":     row.supplier
        };
        let self = this;
        this.dataService.getSupplierName(params).then(data => {
            $log.info("getSupplierName result: ", data);
            self.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
        });
    }
}

export default RiFaiReportController;