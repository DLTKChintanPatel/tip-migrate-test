// LINT_TAG D656A007C3C52AC188F934FC86B722FB6A788F2098D6E040F5CA18FF3E8ABA3D
'use strict';
import $log from 'hlog';
import chReportsController from '../chReports.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openDepartmentFindForm } from "../../../../common/departmentFindForm/departmentFindForm.controller";
import { openCustomerFindForm } from "../../../../common/customerFindForm/customerFindForm.controller";
import { openPartNumberFindForm } from "../../../../common/partNumberFindForm/partNumberFindForm.controller";
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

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
        this.customerMRUValues = this.dataService.getMRUList('customerNumberMRU');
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
            this.validateChNumber()
                .then(pass => {
                    if (pass) {
                        this.updateMRUs();
                        this.doReportDownload();
                    }
                });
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
        if (this.fromDate && this.toDate && this.fromDate > this.toDate) {
            result.success = false;
            let warn = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE;
            result.messages.push(warn);
        }

        return result;
    }

    validateChNumber() {
        if (this.chNumber) {
            let params = {};
            params.chnumber = this.chNumber;
            params.businessUnit = this.userData.businessUnit;
            return this.chParetoService.checkChIdentification(params).then( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    if (!data.success) {
                        let message = this.vari[0].CH_NUMBER_NOT_VALID;
                        message = message.replace("%1%", this.chNumber);
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.chNumber = null;
                        return false;
                    } else {
                        this.showChNumberRead = false;
                        return true;
                    }
                }
            });
        }
        return Promise.resolve(true);
    }

    doReportDownload() {
        this.populateDateFromAndTo();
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
        downloadFileFromServer('PUT', 'ch/getParetoReport', params);
    }

    populateDateFromAndTo() {
        this.fromDate = this.fromDate ? this.fromDate : this.toDate;
        this.toDate = this.toDate ? this.toDate : this.fromDate;
    }

    updateMRUs () {
        if (this.chNumber) {
            this.dataService.addMRUEntry('chNumberMRU', this.chNumber);
        }
        if (this.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.partNumber);
        }
        if (this.customer) {
            this.dataService.addMRUEntry('customerNumberMRU', this.customer);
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
