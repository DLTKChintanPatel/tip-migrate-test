// LINT_TAG BD89643122ACE0FDB82FBE7EE19D4798FEC399A03BFDDA2A12E31955C80FD4B5
'use strict';
import $log from 'hlog';
import chReportsController from '../chReports.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openDepartmentFindForm } from "../../../../common/departmentFindForm/departmentFindForm.controller";
import { openCustomerFindForm } from "../../../../common/customerFindForm/customerFindForm.controller";
import { openPartNumberFindForm } from "../../../../common/partNumberFindForm/partNumberFindForm.controller";

class chParetoController extends chReportsController {
    constructor(chParetoService, dataService, $state, chreportsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('chPareto', dataService, chreportsdomain, chParetoService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.chParetoService = chParetoService;

        this.statusList = [
            {
                "id":      "NEW",
                "display": "NEW New,Add Detail"
            },
            {
                "id":      "WE",
                "display": "WE  Waiting Evaluation"
            },
            {
                "id":      "WCA",
                "display": "WCA Waiting Corrective Acton"
            },
            {
                "id":      "WA",
                "display": "WA  Waiting Approval"
            },
            {
                "id":      "WCL",
                "display": "WCL Waiting Close"
            },
            {
                "id":      "CLS",
                "display": "CLS Closed"
            },
            {
                "id":      "VD",
                "display": "VD  Void"
            }
        ];

        this.openStati = [ "NEW", "WE", "WCA", "WA", "WCL" ];
        this.chTypeListAll = [];
        this.chTypeListActive = [];
        this.chType = [];
        this.chTypes = [];

        this.setup();
    }

    selectOpenStati() {
        this.status = angular.copy(this.openStati);
    }

    clearStati() {
        this.status = [];
    }

    setup() {
        this.getChTypes();

        this.chNumberMRUValues = this.dataService.getMRUList('chNumberMRU');
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.customerMRUValues = this.dataService.getMRUList('customerMRU');
    }

    getChTypes() {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.allowQueryLbu = this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint;
        this.chParetoService.getAllChTypes(params).then( data => {
            $log.info("getChTypes result: ", data);
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.chTypeListAll = data.chTypeList;
                this.chTypeListActive = [];
                this.chTypeListAll.forEach( item => {
                    if (item.rstatus == 'A') {
                        this.chTypeListActive.push(item);
                    }
                });
                this.inactiveChange();
                this.setupReport();
            }
        });
    }

    inactiveChange() {
        if (this.includeInactive) {
            this.chTypes = angular.copy(this.chTypeListAll);
        } else {
            this.chTypes = angular.copy(this.chTypeListActive);
        }
        for (let i = (this.chType.length - 1); i >= 0; i--) {
            let idx = this.chTypes.findIndex( item => {
                return item.chType == this.chType[i];
            } );
            if (idx < 0) {
                this.chType.splice(idx, 1);
            }
        }
    }

    setupReport() {
        this.toDate = new Date();
        let millis = this.toDate.getTime() - 15768000000;
        this.fromDate = new Date(millis);
        this.includeInactive = false;
        this.inactiveChange();
        this.chType = [];
        this.chTypes.forEach(item =>{
            this.chType.push(item.chType);
        });
        this.groupBy = "partNumber";
        this.chNumber = "";
        this.partNumber = "";
        this.customer = "";
        this.assignedTo = "";
        this.department = "";
        this.showSql = false;
        this.status = [];
        this.reportOption = 'report';
    }

    triggerReport() {
        let res = this.validate();
        if (res.success) {
            this.updateMRUs();
            this.doReportDownload();
        } else {
            let warningMessage = res.messages.join("\n");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validate() {
        let result = {};
        result.success = true;
        result.messages = [];
        if (!this.chType || this.chType.length < 1) {
            result.success = false;
            let warn = this.vari[0].PLEASE_SELECT_AT_LEAST_ONE_REP;
            let rep = this.vari[0].CH_TYPE;
            warn = warn.replace("%1%", rep);
            result.messages.push(warn);
        }
        if (!this.chNumber && !this.status.length) {
            result.success = false;
            let warn = this.vari[0].PLEASE_ENTER_STATUS_OR_CHNUMBER;
            result.messages.push(warn);
        }

        return result;
    }

    validateChNumber() {
        if (this.chNumber) {
            let params = {};
            params.chnumber = this.chNumber;
            params.businessUnit = this.userData.businessUnit;
            this.chParetoService.checkChIdentification(params).then( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (!data.success) {
                        let message = this.vari[0].CH_NUMBER_NOT_VALID;
                        message = message.replace("%1%", this.chNumber);
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.chNumber = null;
                    } else {
                        this.showChNumberRead = false;
                    }
                }
            });
        }
    }

    doReportDownload() {
        let params = {};
        params.reportOption = this.reportOption;
        params.chTypeList = this.chType;
        params.groupBy = this.groupBy;
        params.chnumber = this.chNumber;
        params.partNumber = this.partNumber;
        params.customer = this.customer;
        params.assignedTo = this.assignedTo;
        params.department = this.department;
        params.dateFrom = this.fromDate ? this.dateToFrmtDate(this.fromDate) : null ;
        params.dateTo = this.toDate ? this.dateToFrmtDate(this.toDate) : null ;
        params.businessUnit = this.userData.businessUnit;
        params.statusList = this.status;
        params.showSql = this.showSql;
        this.dataService.getChParetoReport(params).then( result => {
            var contentDispositionHeader = result.headers('Content-Disposition');
            var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
            var file = new Blob([ result.data ], { "type": 'octet/stream' });
            let dllink = document.createElement('a');
            dllink.href = window.URL.createObjectURL(file);
            dllink.setAttribute("download", fileName);
            document.body.appendChild(dllink);
            dllink.click();
            document.body.removeChild(dllink);
        });
    }

    updateMRUs () {
        if (this.chNumber) {
            this.dataService.addMRUEntry('chNumberMRU', this.chNumber);
        }
        if (this.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.partNumber);
        }
        if (this.customer) {
            this.dataService.addMRUEntry('customerMRU', this.customer);
        }
    }

    findPart() {
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rows) {
        angular.element('#partNumberQuery').modal('hide');
        this.partNumber = rows[0].partNumber;
    }

    findCustomer() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this, "CH");
    }

    customerFindFormGridClickOK(rows) {
        angular.element('#customerQuery').modal('hide');
        this.customer = rows[0].customer;
    }

    findLogin() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false, null);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows && rows.length) {
            this.assignedTo = rows[0].loginId;
        }
    }

    findDept() {
        openDepartmentFindForm(this);
    }

    departmentFindFormGridClickOK(rows) {
        this.department = rows[0].deptNumber;
    }
}

export default chParetoController;
